const Teacher = require('../models/Teacher');
const Student = require('../models/Student');
const Section = require('../models/Section');
const ClassModel = require('../models/Class');
const StudentGroup = require('../models/StudentGroup');
const Period = require('../models/Period');
const Subject = require('../models/Subject');
const Staff = require('../models/Staff');
const LibraryMember = require('../models/LibraryMember');
const User = require('../../../models/User');
const Book = require('../../Library/models/Book');
const Setting = require('../../SystemConfiguration/models/Setting');
const studentService = require('../services/studentService');
const classService = require('../services/classService');
const sectionService = require('../services/sectionService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const mongoose = require('mongoose');

class LookupController {
  /**
   * GET /get-teachers
   * Matches PHP: APIGetAllIndex::getTeachers()
   */
  async getTeachers(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;
      const skip = (page - 1) * perPage;

      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const matchStage = {
        instituteId: new mongoose.Types.ObjectId(instituteId),
        branchId: new mongoose.Types.ObjectId(branchId),
        deletedAt: null,
      };

      const pipeline = [
        { $match: matchStage },
        {
          $lookup: {
            from: 'users',
            localField: 'userId',
            foreignField: '_id',
            as: 'user',
          },
        },
        { $unwind: '$user' },
        {
          $project: {
            id: '$_id',
            user_id: '$user._id',
            name: '$user.name',
            phone: '$user.phone',
            image: '$user.image',
            role_id: '$user.roleId',
            user_type: '$user.userType',
            designation: 1,
            gender: 1,
            religion: 1,
            sl: 1,
            teacher_status: '$status',
          },
        },
        { $sort: { id: -1 } },
      ];

      const countPipeline = [...pipeline, { $count: 'total' }];

      pipeline.push({ $skip: skip }, { $limit: perPage });

      const [data, countResult] = await Promise.all([
        Teacher.aggregate(pipeline),
        Teacher.aggregate(countPipeline),
      ]);

      const total = countResult[0]?.total || 0;
      const paginated = formatPagination(data, total, page, perPage);

      return responseSuccess(res, paginated, 'Teachers has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-staffs
   * Matches PHP: APIGetAllIndex::getStaffs()
   */
  async getStaffs(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;
      const skip = (page - 1) * perPage;

      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const matchStage = {
        instituteId: new mongoose.Types.ObjectId(instituteId),
        branchId: new mongoose.Types.ObjectId(branchId),
        deletedAt: null,
      };

      const pipeline = [
        { $match: matchStage },
        {
          $lookup: {
            from: 'users',
            localField: 'userId',
            foreignField: '_id',
            as: 'user',
          },
        },
        { $unwind: '$user' },
        {
          $lookup: {
            from: 'departments',
            localField: 'departmentId',
            foreignField: '_id',
            as: 'department',
          },
        },
        { $unwind: '$department' },
        {
          $project: {
            id: '$_id',
            user_id: '$user._id',
            name: '$user.name',
            phone: '$user.phone',
            image: '$user.image',
            role_id: '$user.roleId',
            user_type: '$user.userType',
            designation: 1,
            gender: 1,
            religion: 1,
            sl: 1,
            department_name: '$department.departmentName',
          },
        },
        { $sort: { id: -1 } },
      ];

      const countPipeline = [...pipeline, { $count: 'total' }];

      pipeline.push({ $skip: skip }, { $limit: perPage });

      const [data, countResult] = await Promise.all([
        Staff.aggregate(pipeline),
        Staff.aggregate(countPipeline),
      ]);

      const total = countResult[0]?.total || 0;
      const paginated = formatPagination(data, total, page, perPage);

      return responseSuccess(res, paginated, 'Staffs has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-library-members
   * Matches PHP: APIGetAllIndex::getLibraryMembers()
   */
  async getLibraryMembers(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;
      const search = req.query.search;
      const memberType = req.query.member_type;
      const sortBy = req.query.sort_by || 'id';
      const sortOrder = req.query.sort_order === 'asc' ? 1 : -1;

      const instituteId = req.instituteId;
      const branchId = req.branchId;

      const skip = (page - 1) * perPage;

      const pipeline = [
        {
          $match: {
            instituteId: new mongoose.Types.ObjectId(instituteId),
            branchId: new mongoose.Types.ObjectId(branchId),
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
        { $unwind: '$user' },
      ];

      // Search filter
      if (search) {
        const searchRegex = { $regex: search, $options: 'i' };
        pipeline.push({
          $match: {
            $or: [
              { 'user.name': searchRegex },
              { 'user.email': searchRegex },
              { memberType: searchRegex },
            ],
          },
        });
      }

      // Member type filter
      if (memberType) {
        pipeline.push({
          $match: { memberType },
        });
      }

      // Projection mapping to match PHP
      pipeline.push({
        $project: {
          id: '$_id',
          member_type: '$memberType',
          created_at: '$createdAt',
          user: {
            id: '$user._id',
            name: '$user.name',
            phone: '$user.phone',
            email: '$user.email',
            image: '$user.image',
          },
        },
      });

      // Sorting
      const allowedSort = ['id', 'member_type', 'created_at'];
      const resolvedSort = allowedSort.includes(sortBy) ? sortBy : 'id';
      pipeline.push({
        $sort: { [resolvedSort]: sortOrder },
      });

      const countPipeline = [...pipeline, { $count: 'total' }];

      pipeline.push({ $skip: skip }, { $limit: perPage });

      const [data, countResult] = await Promise.all([
        LibraryMember.aggregate(pipeline),
        LibraryMember.aggregate(countPipeline),
      ]);

      const total = countResult[0]?.total || 0;
      const paginated = formatPagination(data, total, page, perPage);

      return responseSuccess(res, paginated, 'Library Members fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-students
   * Matches PHP: APIGetAllIndex::getStudentsByClassSectionGroup()
   */
  async getStudentsByClassSectionGroup(req, res, next) {
    try {
      const classId = req.query.class_id;
      const sectionId = req.query.section_id;
      const groupId = req.query.group_id;
      const perPage = parseInt(req.query.per_page) || 10;

      const students = await studentService.getStudentsByClassSectionGroup(
        classId ? new mongoose.Types.ObjectId(classId) : null,
        sectionId ? new mongoose.Types.ObjectId(sectionId) : null,
        groupId ? new mongoose.Types.ObjectId(groupId) : null,
        perPage,
        req.instituteId,
        req.branchId
      );

      return responseSuccess(res, students, 'Students has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-classes
   * Matches PHP: APIGetAllIndex::getClasses()
   */
  async getClasses(req, res, next) {
    try {
      const classes = await ClassModel.find({
        instituteId: req.instituteId,
        branchId: req.branchId,
      })
        .select('_id className status')
        .lean();

      // Match PHP keys (id, class_name)
      const mapped = classes.map(c => ({
        id: c._id,
        class_name: c.className,
        status: c.status,
      }));

      return responseSuccess(res, mapped, 'Class has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-sections
   * Matches PHP: APIGetAllIndex::getSections()
   */
  async getSections(req, res, next) {
    try {
      const sections = await Section.find({
        instituteId: req.instituteId,
        branchId: req.branchId,
      })
        .select('_id sectionName classId')
        .populate('classId', 'className')
        .lean();

      const mapped = sections.map(s => ({
        id: s._id,
        section_name: s.sectionName,
        class_id: s.classId?._id || null,
        class_name: s.classId?.className || null,
      }));

      return responseSuccess(res, mapped, 'Sections has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-groups
   * Matches PHP: APIGetAllIndex::getGroups()
   */
  async getGroups(req, res, next) {
    try {
      const groups = await StudentGroup.find({
        instituteId: req.instituteId,
        branchId: req.branchId,
      })
        .select('_id groupName')
        .lean();

      const mapped = groups.map(g => ({
        id: g._id,
        group_name: g.groupName,
      }));

      return responseSuccess(res, mapped, 'Groups has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-section/:classId
   * Matches PHP: APIGetAllIndex::classWiseSection()
   */
  async classWiseSection(req, res, next) {
    try {
      const sections = await Section.find({
        instituteId: req.instituteId,
        branchId: req.branchId,
        classId: req.params.classId,
      })
        .select('_id classId studentGroupId sectionName')
        .lean();

      const mapped = sections.map(s => ({
        id: s._id,
        class_id: s.classId,
        student_group_id: s.studentGroupId,
        section_name: s.sectionName,
      }));

      return responseSuccess(res, mapped, 'Class Wise Section has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-group/:groupId
   * Matches PHP: APIGetAllIndex::groupWiseSection()
   */
  async groupWiseSection(req, res, next) {
    try {
      const sections = await Section.find({
        instituteId: req.instituteId,
        branchId: req.branchId,
        studentGroupId: req.params.groupId,
      })
        .select('_id classId studentGroupId sectionName')
        .lean();

      const mapped = sections.map(s => ({
        id: s._id,
        class_id: s.classId,
        student_group_id: s.studentGroupId,
        section_name: s.sectionName,
      }));

      return responseSuccess(res, mapped, 'Group Wise Section has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-periods
   * Matches PHP: APIGetAllIndex::getPeriods()
   */
  async getPeriods(req, res, next) {
    try {
      const periods = await Period.find({
        instituteId: req.instituteId,
        branchId: req.branchId,
      })
        .select('_id period serialNo')
        .lean();

      const mapped = periods.map(p => ({
        id: p._id,
        period: p.period,
        serial_no: p.serialNo,
      }));

      return responseSuccess(res, mapped, 'Periods has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-subjects
   * Matches PHP: APIGetAllIndex::getSubjects()
   */
  async getSubjects(req, res, next) {
    try {
      const subjects = await Subject.find({
        instituteId: req.instituteId,
        branchId: req.branchId,
        deletedAt: null,
      })
        .select('_id subjectName subjectCode classId groupId')
        .lean();

      const mapped = subjects.map(s => ({
        id: s._id,
        subject_name: s.subjectName,
        subject_code: s.subjectCode,
        class_id: s.classId,
        group_id: s.groupId,
      }));

      return responseSuccess(res, mapped, 'Subjects has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-subject/:classId
   * Matches PHP: APIGetAllIndex::getClassWiseSubjects()
   */
  async classWiseSubjects(req, res, next) {
    try {
      const subjects = await Subject.find({
        instituteId: req.instituteId,
        branchId: req.branchId,
        classId: req.params.classId,
        deletedAt: null,
      })
        .select('_id subjectName subjectCode classId groupId')
        .lean();

      const mapped = subjects.map(s => ({
        id: s._id,
        subject_name: s.subjectName,
        subject_code: s.subjectCode,
        class_id: s.classId,
        group_id: s.groupId,
      }));

      return responseSuccess(res, mapped, 'Class wise subjects has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /get-books
   * Matches PHP: APIGetAllIndex::getBooks()
   */
  async getBooks(req, res, next) {
    try {
      // Books are not strictly scoped by institute/branch in the schema but let's query as match
      const books = await Book.find({}).lean();

      const mapped = books.map(b => ({
        id: b._id,
        code: b.isbn || null,
        book_name: b.title,
        author: b.author || null,
        quantity: b.totalCopies || 0,
      }));

      return responseSuccess(res, mapped, 'Books has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /at-a-glance
   * Matches PHP: APIGetAllIndex::atAGlance()
   */
  async atAGlance(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 10;
      const page = parseInt(req.query.page) || 1;
      const skip = (page - 1) * perPage;

      const instituteId = req.instituteId;
      const branchId = req.branchId;

      // Find active academic year option
      let activeYearId = null;
      const activeYearSetting = await Setting.findOne({ key: 'academic_year' }).lean();
      if (activeYearSetting && mongoose.Types.ObjectId.isValid(activeYearSetting.value)) {
        activeYearId = new mongoose.Types.ObjectId(activeYearSetting.value);
      }

      // If active year option not configured, fallback to finding most recent academic year
      if (!activeYearId) {
        const AcademicYear = require('../models/AcademicYear');
        const recent = await AcademicYear.findOne({}).sort({ year: -1 }).lean();
        if (recent) {
          activeYearId = recent._id;
        }
      }

      if (!activeYearId) {
        return responseSuccess(res, formatPagination([], 0, page, perPage), 'Students has been fetched successfully.');
      }

      const matchStage = {
        instituteId: new mongoose.Types.ObjectId(instituteId),
        branchId: new mongoose.Types.ObjectId(branchId),
        sessionId: activeYearId,
        deletedAt: null,
      };

      const pipeline = [
        { $match: matchStage },
        // JOIN students
        {
          $lookup: {
            from: 'students',
            localField: 'studentId',
            foreignField: '_id',
            as: 'student',
          },
        },
        { $unwind: '$student' },
        // JOIN users
        {
          $lookup: {
            from: 'users',
            localField: 'student.userId',
            foreignField: '_id',
            as: 'user',
          },
        },
        { $unwind: '$user' },
        // JOIN classes
        {
          $lookup: {
            from: 'classes',
            localField: 'classId',
            foreignField: '_id',
            as: 'class',
          },
        },
        { $unwind: { path: '$class', preserveNullAndEmptyArrays: true } },
        // JOIN sections
        {
          $lookup: {
            from: 'sections',
            localField: 'sectionId',
            foreignField: '_id',
            as: 'section',
          },
        },
        { $unwind: { path: '$section', preserveNullAndEmptyArrays: true } },
        // JOIN groups
        {
          $lookup: {
            from: 'studentgroups',
            localField: 'student.group',
            foreignField: '_id',
            as: 'group',
          },
        },
        { $unwind: { path: '$group', preserveNullAndEmptyArrays: true } },
        {
          $project: {
            id: '$student._id',
            firstName: '$student.firstName',
            lastName: '$student.lastName',
            phone: '$student.phone',
            registrationNo: '$student.registrationNo',
            roll: 1,
            class_name: '$class.className',
            section_name: '$section.sectionName',
            group_name: '$group.groupName',
            image: '$user.image',
          },
        },
        { $sort: { roll: 1 } },
      ];

      const countPipeline = [...pipeline, { $count: 'total' }];

      pipeline.push({ $skip: skip }, { $limit: perPage });

      const [data, countResult] = await Promise.all([
        mongoose.model('StudentSession').aggregate(pipeline),
        mongoose.model('StudentSession').aggregate(countPipeline),
      ]);

      const total = countResult[0]?.total || 0;
      const paginated = formatPagination(data, total, page, perPage);

      return responseSuccess(res, paginated, 'Students has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LookupController();
