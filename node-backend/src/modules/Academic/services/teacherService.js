const Teacher = require('../models/Teacher');
const User = require('../../../models/User');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

class TeacherService {
  /**
   * Get paginated teachers with user info.
   * Matches PHP: APITeacherController::index() with JOIN users
   */
  async getTeachers(instituteId, branchId, perPage = 10, page = 1) {
    const skip = (page - 1) * perPage;

    const pipeline = [
      {
        $match: {
          instituteId: new mongoose.Types.ObjectId(instituteId),
          branchId: new mongoose.Types.ObjectId(branchId),
          deletedAt: null,
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          id: '$_id',
          userId: '$user._id',
          name: '$user.name',
          email: '$user.email',
          phone: '$user.phone',
          image: '$user.image',
          roleId: '$user.roleId',
          status: '$user.status',
          userStatus: '$user.userStatus',
          userType: '$user.userType',
          designation: 1,
          birthday: 1,
          gender: 1,
          religion: 1,
          sl: 1,
          blood: 1,
          address: 1,
          teacherStatus: '$status',
          isAdministrator: 1,
        },
      },
      { $sort: { _id: -1 } },
      { $skip: skip },
      { $limit: perPage },
    ];

    const countPipeline = [
      {
        $match: {
          instituteId: new mongoose.Types.ObjectId(instituteId),
          branchId: new mongoose.Types.ObjectId(branchId),
          deletedAt: null,
        },
      },
      { $count: 'total' },
    ];

    const [data, countResult] = await Promise.all([
      Teacher.aggregate(pipeline),
      Teacher.aggregate(countPipeline),
    ]);

    const total = countResult[0]?.total || 0;
    return { data, total, page, perPage };
  }

  /**
   * Find teacher by ID with user info.
   * Matches PHP: APITeacherController::show() with JOIN users
   */
  async findTeacherById(id) {
    return Teacher.findOne({ _id: id, deletedAt: null }).lean();
  }

  /**
   * Find teacher by ID with user details (aggregate).
   */
  async findTeacherWithUser(id) {
    const pipeline = [
      { $match: { _id: new mongoose.Types.ObjectId(id), deletedAt: null } },
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          id: '$_id',
          userId: '$user._id',
          name: '$user.name',
          email: '$user.email',
          phone: '$user.phone',
          image: '$user.image',
          roleId: '$user.roleId',
          status: '$user.status',
          userStatus: '$user.userStatus',
          userType: '$user.userType',
          designation: 1,
          birthday: 1,
          gender: 1,
          religion: 1,
          sl: 1,
          blood: 1,
          address: 1,
          teacherStatus: '$status',
          isAdministrator: 1,
        },
      },
    ];

    const result = await Teacher.aggregate(pipeline);
    return result[0] || null;
  }

  /**
   * Create a teacher with associated user account.
   * Matches PHP: APITeacherController::store() — DB transaction
   */
  async createTeacher(teacherData, userData, instituteId, branchId) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // 1. Hash password and create User
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const [user] = await User.create(
        [
          {
            instituteId,
            branchId,
            name: userData.name,
            email: userData.email,
            password: hashedPassword,
            roleId: userData.roleId,
            userType: userData.userType || 'Teacher',
            phone: userData.phone,
            image: userData.image || null,
            status: 1,
          },
        ],
        { session }
      );

      // 2. Create Teacher
      const [teacher] = await Teacher.create(
        [
          {
            instituteId,
            branchId,
            userId: user._id,
            name: teacherData.name,
            designation: teacherData.designation || null,
            departmentId: teacherData.departmentId || null,
            birthday: teacherData.birthday || null,
            gender: teacherData.gender || null,
            religion: teacherData.religion || null,
            phone: teacherData.phone || null,
            blood: teacherData.blood || null,
            sl: teacherData.sl || null,
            address: teacherData.address || null,
            joiningDate: teacherData.joiningDate || null,
            isAdministrator: teacherData.isAdministrator || '0',
            accessKey: userData.password,
          },
        ],
        { session }
      );

      await session.commitTransaction();
      session.endSession();

      return teacher;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  /**
   * Update a teacher and associated user.
   * Matches PHP: APITeacherController::update()
   */
  async updateTeacher(teacherData, userData, teacherId) {
    // Update teacher record
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) return null;

    Object.assign(teacher, {
      name: teacherData.name,
      designation: teacherData.designation || null,
      departmentId: teacherData.departmentId || null,
      birthday: teacherData.birthday || null,
      gender: teacherData.gender || null,
      religion: teacherData.religion || null,
      phone: teacherData.phone || null,
      blood: teacherData.blood || null,
      sl: teacherData.sl || null,
      address: teacherData.address || null,
      joiningDate: teacherData.joiningDate || null,
      isAdministrator: teacherData.isAdministrator || '0',
    });

    if (userData.password) {
      teacher.accessKey = userData.password;
    }
    await teacher.save();

    // Update user record
    if (teacher.userId) {
      const user = await User.findById(teacher.userId);
      if (user) {
        user.name = userData.name;
        user.email = userData.email;
        user.phone = userData.phone;
        user.roleId = userData.roleId;
        user.userType = userData.userType;
        if (userData.password) {
          user.password = await bcrypt.hash(userData.password, 10);
        }
        if (userData.image) {
          user.image = userData.image;
        }
        await user.save();
      }
    }

    return teacher;
  }

  /**
   * Delete a teacher and associated user.
   * Matches PHP: APITeacherController::destroy()
   */
  async deleteTeacher(id) {
    const teacher = await Teacher.findById(id);
    if (!teacher) return null;

    // Soft delete teacher
    teacher.deletedAt = new Date();
    await teacher.save();

    // Delete associated user
    if (teacher.userId) {
      await User.findByIdAndDelete(teacher.userId);
    }

    return teacher;
  }

  /**
   * Enable/disable teacher status.
   * Matches PHP: APITeacherController::statusEnable/statusDisable
   */
  async setTeacherStatus(id, status) {
    const teacher = await Teacher.findById(id);
    if (!teacher) return null;

    teacher.status = status;
    await teacher.save();

    if (teacher.userId) {
      await User.findByIdAndUpdate(teacher.userId, { userStatus: status });
    }

    return teacher;
  }

  /**
   * Bulk delete teachers.
   * Matches PHP: APITeacherController::teacherMultipleDelete()
   */
  async bulkDeleteTeachers(teacherIds) {
    const deletedTeachers = [];
    const deletedUsers = [];

    for (const teacherId of teacherIds) {
      const teacher = await Teacher.findById(teacherId);
      if (teacher) {
        if (teacher.userId) {
          await User.findByIdAndDelete(teacher.userId);
          deletedUsers.push(teacher.userId);
        }
        teacher.deletedAt = new Date();
        await teacher.save();
        deletedTeachers.push(teacher._id);
      }
    }

    return { deletedTeachers, deletedUsers };
  }
}

module.exports = new TeacherService();
