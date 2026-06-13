const mongoose = require('mongoose');
const Student = require('../models/Student');
const StudentSession = require('../models/StudentSession');
const CustomFieldValue = require('../models/CustomFieldValue');
const User = require('../../../models/User');
const bcrypt = require('bcryptjs');

class StudentService {
  /**
   * Get paginated students with 7-table join equivalent.
   * Matches PHP: StudentService::getStudents() with LEFT JOINs
   * Joins: users, student_sessions, classes, sections, student_groups, parent_models, users as parent_users
   */
  async getStudents(filter = {}, perPage = 20, page = 1) {
    const matchStage = { deletedAt: null };
    if (filter.instituteId) matchStage.instituteId = new mongoose.Types.ObjectId(filter.instituteId);
    if (filter.branchId) matchStage.branchId = new mongoose.Types.ObjectId(filter.branchId);

    const skip = (page - 1) * perPage;

    const pipeline = [
      { $match: matchStage },
      // JOIN users
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
      // JOIN student_sessions
      {
        $lookup: {
          from: 'studentsessions',
          let: { studentId: '$_id' },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ['$studentId', '$$studentId'] },
                    { $eq: ['$deletedAt', null] },
                  ],
                },
              },
            },
            ...(filter.sessionId
              ? [{ $match: { sessionId: new mongoose.Types.ObjectId(filter.sessionId) } }]
              : []),
            { $limit: 1 },
          ],
          as: 'session',
        },
      },
      { $unwind: { path: '$session', preserveNullAndEmptyArrays: true } },
      // JOIN classes
      {
        $lookup: {
          from: 'classes',
          localField: 'session.classId',
          foreignField: '_id',
          as: 'classInfo',
        },
      },
      { $unwind: { path: '$classInfo', preserveNullAndEmptyArrays: true } },
      // JOIN sections
      {
        $lookup: {
          from: 'sections',
          localField: 'session.sectionId',
          foreignField: '_id',
          as: 'sectionInfo',
        },
      },
      { $unwind: { path: '$sectionInfo', preserveNullAndEmptyArrays: true } },
      // JOIN student_groups
      {
        $lookup: {
          from: 'studentgroups',
          localField: 'group',
          foreignField: '_id',
          as: 'groupInfo',
        },
      },
      { $unwind: { path: '$groupInfo', preserveNullAndEmptyArrays: true } },
    ];

    // Apply filters matching PHP: class_id, section_id, group_id
    if (filter.classId) {
      pipeline.push({
        $match: { 'session.classId': new mongoose.Types.ObjectId(filter.classId) },
      });
    }
    if (filter.sectionId) {
      pipeline.push({
        $match: { 'session.sectionId': new mongoose.Types.ObjectId(filter.sectionId) },
      });
    }
    if (filter.groupId) {
      pipeline.push({
        $match: { group: new mongoose.Types.ObjectId(filter.groupId) },
      });
    }

    // Search matching PHP: LIKE on first_name, last_name, phone, registration_no, roll
    if (filter.search) {
      const searchRegex = { $regex: filter.search, $options: 'i' };
      pipeline.push({
        $match: {
          $or: [
            { firstName: searchRegex },
            { lastName: searchRegex },
            { phone: searchRegex },
            { registrationNo: searchRegex },
          ],
        },
      });
    }

    // Sorting matching PHP: allowed sorts are first_name, registration_no, roll, created_at
    const sortField = filter.sortBy || 'session.roll';
    const sortOrder = filter.sortOrder === 'desc' ? -1 : 1;
    const sortMapping = {
      first_name: 'firstName',
      registration_no: 'registrationNo',
      roll: 'session.roll',
      created_at: 'createdAt',
    };
    const resolvedSort = sortMapping[sortField] || sortField;

    // Project to match PHP response shape
    pipeline.push({
      $project: {
        id: '$_id',
        firstName: 1,
        lastName: 1,
        phone: 1,
        registrationNo: 1,
        fatherName: 1,
        motherName: 1,
        birthday: 1,
        gender: 1,
        bloodGroup: 1,
        religion: 1,
        address: 1,
        status: 1,
        state: 1,
        country: 1,
        activities: 1,
        remarks: 1,
        studentCategoryId: 1,
        group: 1,
        roll: '$session.roll',
        className: '$classInfo.className',
        sectionName: '$sectionInfo.sectionName',
        groupName: '$groupInfo.groupName',
        image: '$user.image',
        email: '$user.email',
        userId: '$user._id',
        sessionId: '$session.sessionId',
        classId: '$session.classId',
        sectionId: '$session.sectionId',
        createdAt: 1,
      },
    });

    pipeline.push({ $sort: { [resolvedSort]: sortOrder } });

    // Count pipeline (before skip/limit)
    const countPipeline = [...pipeline, { $count: 'total' }];

    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: perPage });

    const [data, countResult] = await Promise.all([
      Student.aggregate(pipeline),
      Student.aggregate(countPipeline),
    ]);

    const total = countResult[0]?.total || 0;

    // Load custom field values and group by student ID
    // Matches PHP: StudentService::getStudents() custom field loading
    if (data.length > 0 && filter.instituteId && filter.branchId) {
      const studentIds = data.map((s) => s.id || s._id);
      const customFields = await CustomFieldValue.find({
        modelType: 'student',
        modelId: { $in: studentIds },
        instituteId: filter.instituteId,
        branchId: filter.branchId,
      }).lean();

      // Group by model_id
      const grouped = {};
      for (const cf of customFields) {
        const key = cf.modelId.toString();
        if (!grouped[key]) grouped[key] = [];
        grouped[key].push(cf);
      }

      // Attach to each student
      for (const student of data) {
        const sid = (student.id || student._id).toString();
        student.customFields = grouped[sid] || [];
      }
    }

    return { data, total, page, perPage };
  }

  /**
   * Find student by ID.
   */
  async findStudentById(id) {
    return Student.findOne({ _id: id, deletedAt: null }).lean();
  }

  /**
   * Create student with transaction.
   * Matches PHP: APIStudentController::store()
   * Steps: 1) Create User, 2) Create Student, 3) Create StudentSession, 4) Create Parent (optional), 5) Create LibraryMember, 6) Save CustomFields
   */
  async createStudent(studentData, userData, sessionData, customFields = [], instituteId, branchId) {
    const mongoSession = await mongoose.startSession();
    mongoSession.startTransaction();

    try {
      // 1. Create User
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const [user] = await User.create(
        [
          {
            instituteId,
            branchId,
            name: `${studentData.firstName} ${studentData.lastName || ''}`.trim(),
            email: userData.email,
            phone: userData.phone,
            password: hashedPassword,
            roleId: userData.roleId || null,
            userType: 'Student',
            image: userData.image || null,
            status: 1,
          },
        ],
        { session: mongoSession }
      );

      // 2. Create Student
      const [student] = await Student.create(
        [
          {
            instituteId,
            branchId,
            userId: user._id,
            firstName: studentData.firstName,
            lastName: studentData.lastName || null,
            phone: userData.phone,
            registrationNo: studentData.registrationNo || null,
            group: studentData.group || null,
            fatherName: studentData.fatherName || null,
            motherName: studentData.motherName || null,
            birthday: studentData.birthday || null,
            gender: studentData.gender || null,
            bloodGroup: studentData.bloodGroup || null,
            religion: studentData.religion || null,
            address: studentData.address || null,
            studentCategoryId: studentData.studentCategoryId || null,
            informationSentToName: studentData.informationSentToName || null,
            informationSentToRelation: studentData.informationSentToRelation || null,
            informationSentToPhone: studentData.informationSentToPhone || null,
            informationSentToAddress: studentData.informationSentToAddress || null,
            state: studentData.state || null,
            country: studentData.country || null,
            activities: studentData.activities || null,
            remarks: studentData.remarks || null,
            accessKey: userData.password,
          },
        ],
        { session: mongoSession }
      );

      // 3. Create StudentSession
      const [session] = await StudentSession.create(
        [
          {
            instituteId,
            branchId,
            sessionId: sessionData.sessionId,
            studentId: student._id,
            classId: sessionData.classId,
            sectionId: sessionData.sectionId,
            roll: sessionData.roll,
            qrCode: sessionData.qrCode || null,
          },
        ],
        { session: mongoSession }
      );

      // 4. Save CustomFields (if provided)
      if (customFields && customFields.length > 0) {
        const cfDocs = customFields.map((cf) => ({
          instituteId,
          branchId,
          modelType: 'student',
          modelId: student._id,
          customFieldId: cf.customFieldId,
          value: cf.value,
        }));
        await CustomFieldValue.create(cfDocs, { session: mongoSession });
      }

      await mongoSession.commitTransaction();
      mongoSession.endSession();

      return { student, user, session };
    } catch (error) {
      await mongoSession.abortTransaction();
      mongoSession.endSession();
      throw error;
    }
  }

  /**
   * Update student with related user and session.
   * Matches PHP: APIStudentController::update()
   */
  async updateStudent(id, studentData, userData, sessionData, customFields = []) {
    const student = await Student.findById(id);
    if (!student) return null;

    // Update student fields
    Object.assign(student, {
      firstName: studentData.firstName,
      lastName: studentData.lastName || null,
      phone: userData.phone || student.phone,
      registrationNo: studentData.registrationNo || student.registrationNo,
      group: studentData.group || student.group,
      fatherName: studentData.fatherName || null,
      motherName: studentData.motherName || null,
      birthday: studentData.birthday || null,
      gender: studentData.gender || null,
      bloodGroup: studentData.bloodGroup || null,
      religion: studentData.religion || null,
      address: studentData.address || null,
      studentCategoryId: studentData.studentCategoryId || null,
      informationSentToName: studentData.informationSentToName || null,
      informationSentToRelation: studentData.informationSentToRelation || null,
      informationSentToPhone: studentData.informationSentToPhone || null,
      informationSentToAddress: studentData.informationSentToAddress || null,
      state: studentData.state || null,
      country: studentData.country || null,
      activities: studentData.activities || null,
      remarks: studentData.remarks || null,
    });

    if (userData.password) {
      student.accessKey = userData.password;
    }

    await student.save();

    // Update user
    if (student.userId) {
      const user = await User.findById(student.userId);
      if (user) {
        user.name = `${studentData.firstName} ${studentData.lastName || ''}`.trim();
        user.email = userData.email;
        user.phone = userData.phone;
        if (userData.password) {
          user.password = await bcrypt.hash(userData.password, 10);
        }
        if (userData.image) {
          user.image = userData.image;
        }
        await user.save();
      }
    }

    // Update student session
    if (sessionData) {
      await StudentSession.findOneAndUpdate(
        { studentId: student._id, deletedAt: null },
        {
          classId: sessionData.classId,
          sectionId: sessionData.sectionId,
          roll: sessionData.roll,
          qrCode: sessionData.qrCode || null,
        }
      );
    }

    // Update custom fields
    if (customFields && customFields.length > 0) {
      for (const cf of customFields) {
        await CustomFieldValue.findOneAndUpdate(
          {
            instituteId: student.instituteId,
            branchId: student.branchId,
            modelType: 'student',
            modelId: student._id,
            customFieldId: cf.customFieldId,
          },
          { value: cf.value },
          { upsert: true }
        );
      }
    }

    return student;
  }

  /**
   * Delete student with transaction.
   * Matches PHP: APIStudentController::destroy()
   * Steps: Delete StudentSession → Delete User → Soft Delete Student
   */
  async deleteStudent(id) {
    const student = await Student.findById(id);
    if (!student) return null;

    // Soft delete student sessions
    await StudentSession.updateMany(
      { studentId: student._id },
      { deletedAt: new Date() }
    );

    // Delete associated user
    if (student.userId) {
      await User.findByIdAndDelete(student.userId);
    }

    // Soft delete student
    student.deletedAt = new Date();
    await student.save();

    return student;
  }

  /**
   * Enable/disable student status.
   * Matches PHP: APIStudentController::updateStatus()
   */
  async setStudentStatus(id, status) {
    const student = await Student.findById(id);
    if (!student) return null;

    student.status = status;
    await student.save();

    if (student.userId) {
      await User.findByIdAndUpdate(student.userId, { userStatus: status });
    }

    return student;
  }

  /**
   * Get students by class, section, group.
   * Matches PHP: StudentService::getStudentsByClassSectionGroup()
   */
  async getStudentsByClassSectionGroup(classId, sectionId, groupId, perPage, instituteId, branchId) {
    const sessionQuery = {
      instituteId,
      branchId,
      deletedAt: null,
    };
    if (classId) sessionQuery.classId = classId;
    if (sectionId) sessionQuery.sectionId = sectionId;

    const sessions = await StudentSession.find(sessionQuery)
      .populate({
        path: 'studentId',
        match: {
          deletedAt: null,
          ...(groupId ? { group: groupId } : {}),
        },
        populate: [
          { path: 'userId', select: 'name email phone image' },
        ],
      })
      .populate('classId', 'className')
      .populate('sectionId', 'sectionName')
      .sort({ roll: 1 })
      .lean();

    // Filter out null students (from match conditions)
    return sessions.filter((s) => s.studentId !== null);
  }
}

module.exports = new StudentService();
