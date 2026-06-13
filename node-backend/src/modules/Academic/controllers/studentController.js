const studentService = require('../services/studentService');
const { responseSuccess, responseError, formatPagination } = require('../dto/responseHelper');
const xlsx = require('xlsx');
const StudentSession = require('../models/StudentSession');
const User = require('../../../models/User');
const path = require('path');
const fs = require('fs');

class StudentController {
  /**
   * GET /students
   * Matches PHP: APIStudentController::index()
   * Supports: pagination, search, class_id, section_id, group_id filters, sorting
   */
  async index(req, res, next) {
    try {
      const perPage = parseInt(req.query.per_page) || 20;
      const page = parseInt(req.query.page) || 1;

      const filter = {
        instituteId: req.instituteId,
        branchId: req.branchId,
      };

      if (req.query.search) filter.search = req.query.search;
      if (req.query.class_id) filter.classId = req.query.class_id;
      if (req.query.section_id) filter.sectionId = req.query.section_id;
      if (req.query.group_id) filter.groupId = req.query.group_id;
      if (req.query.session_id) filter.sessionId = req.query.session_id;
      if (req.query.sort_by) filter.sortBy = req.query.sort_by;
      if (req.query.sort_order) filter.sortOrder = req.query.sort_order;

      const result = await studentService.getStudents(filter, perPage, page);
      const paginated = formatPagination(result.data, result.total, result.page, result.perPage);

      return responseSuccess(res, paginated, 'Students has been fetched successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /students
   * Matches PHP: APIStudentController::store()
   * Transaction: User → Student → StudentSession → CustomFields
   */
  async store(req, res, next) {
    try {
      const studentData = {
        firstName: req.body.first_name,
        lastName: req.body.last_name,
        registrationNo: req.body.registration_no,
        group: req.body.group,
        fatherName: req.body.father_name,
        motherName: req.body.mother_name,
        birthday: req.body.birthday,
        gender: req.body.gender,
        bloodGroup: req.body.blood_group,
        religion: req.body.religion,
        address: req.body.address,
        studentCategoryId: req.body.student_category_id,
        informationSentToName: req.body.information_sent_to_name,
        informationSentToRelation: req.body.information_sent_to_relation,
        informationSentToPhone: req.body.information_sent_to_phone,
        informationSentToAddress: req.body.information_sent_to_address,
        state: req.body.state,
        country: req.body.country,
        activities: req.body.activities,
        remarks: req.body.remarks,
      };

      const userData = {
        email: req.body.email,
        phone: req.body.phone,
        password: req.body.password,
        roleId: req.body.role_id || null,
        image: req.body.imagePath || null,
      };

      const sessionData = {
        sessionId: req.body.session_id,
        classId: req.body.class_id,
        sectionId: req.body.section_id,
        roll: req.body.roll,
        qrCode: req.body.qr_code || null,
      };

      const customFields = req.body.custom_fields || [];

      const result = await studentService.createStudent(
        studentData,
        userData,
        sessionData,
        customFields,
        req.instituteId,
        req.branchId
      );

      return responseSuccess(res, result.student, 'Student has been create successfully.', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /students/:id
   * Matches PHP: APIStudentController::show()
   */
  async show(req, res, next) {
    try {
      const student = await studentService.findStudentById(req.params.id);
      if (!student) {
        return responseError(res, [], 'Student not found.', 404);
      }

      return responseSuccess(res, student, 'Student has been fetch successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /students/:id
   * Matches PHP: APIStudentController::update()
   */
  async update(req, res, next) {
    try {
      const { id } = req.params;

      const studentData = {
        firstName: req.body.first_name,
        lastName: req.body.last_name,
        registrationNo: req.body.registration_no,
        group: req.body.group,
        fatherName: req.body.father_name,
        motherName: req.body.mother_name,
        birthday: req.body.birthday,
        gender: req.body.gender,
        bloodGroup: req.body.blood_group,
        religion: req.body.religion,
        address: req.body.address,
        studentCategoryId: req.body.student_category_id,
        informationSentToName: req.body.information_sent_to_name,
        informationSentToRelation: req.body.information_sent_to_relation,
        informationSentToPhone: req.body.information_sent_to_phone,
        informationSentToAddress: req.body.information_sent_to_address,
        state: req.body.state,
        country: req.body.country,
        activities: req.body.activities,
        remarks: req.body.remarks,
      };

      const userData = {
        email: req.body.email,
        phone: req.body.phone,
        password: req.body.password || null,
        image: req.body.imagePath || null,
      };

      const sessionData = req.body.class_id
        ? {
            classId: req.body.class_id,
            sectionId: req.body.section_id,
            roll: req.body.roll,
            qrCode: req.body.qr_code || null,
          }
        : null;

      const customFields = req.body.custom_fields || [];

      const student = await studentService.updateStudent(id, studentData, userData, sessionData, customFields);
      if (!student) {
        return responseError(res, [], 'Student not found.', 404);
      }

      return responseSuccess(res, student, 'Student has been update successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /students/:id
   * Matches PHP: APIStudentController::destroy()
   */
  async destroy(req, res, next) {
    try {
      const student = await studentService.deleteStudent(req.params.id);
      if (!student) {
        return responseError(res, [], 'Student not found.', 404);
      }

      return responseSuccess(res, [], 'Student has been deleted successfully.');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET/POST /students-status
   * Matches PHP: APIStudentController::updateStatus()
   */
  async updateStatus(req, res, next) {
    try {
      const studentId = req.query.student_id || req.body.student_id;
      const type = req.query.type || req.body.type; // 'enable' or 'disable'

      if (!studentId || !type) {
        return responseError(res, [], 'student_id and type are required.', 422);
      }

      const status = type === 'enable' ? '1' : '0';
      const student = await studentService.setStudentStatus(studentId, status);
      if (!student) {
        return responseError(res, [], 'Student Not Found', 404);
      }

      const message = type === 'enable'
        ? 'Student has been enabled successfully.'
        : 'Student has been disabled successfully.';

      return responseSuccess(res, [], message);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /student-branch-migration
   * Matches PHP: APIStudentController::studentBranchMigration()
   */
  async studentBranchMigration(req, res, next) {
    try {
      const studentId = req.body.student_id;
      const branchId = req.body.branch_id;

      if (!studentId || !branchId) {
        return responseError(res, [], 'student_id and branch_id are required.', 422);
      }

      const studentSession = await StudentSession.findOne({ studentId, deletedAt: null });
      if (!studentSession) {
        return responseError(res, [], 'Student session not found', 404);
      }

      if (studentSession.branchId.toString() === branchId.toString()) {
        return responseError(res, [], 'Student already in this branch');
      }

      studentSession.branchId = branchId;
      await studentSession.save();

      return responseSuccess(res, [], 'Student migration successfully done');
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /students-bulk-imports-download-file
   * Matches PHP: APIStudentController::downloadDemoFile()
   */
  async downloadDemoFile(req, res, next) {
    try {
      const filePath = path.join(__dirname, '../../../../public/uploads/student_xlsx_file/student_demo.xlsx');
      
      // Ensure directory exists
      fs.mkdirSync(path.dirname(filePath), { recursive: true });

      // Create a dummy xlsx demo file if it doesn't exist so download doesn't fail
      if (!fs.existsSync(filePath)) {
        const wb = xlsx.utils.book_new();
        const wsData = [
          ['name', 'mobile_no', 'gender', 'religion', 'fathers_name', 'mothers_name', 'registration_no', 'roll_no', 'address', 'guardian_name', 'guardian_number'],
          ['John Doe', '1234567890', 'Male', 'Christianity', 'Father Doe', 'Mother Doe', 'REG100', '1', '123 St', 'Guardian Doe', '0987654321']
        ];
        const ws = xlsx.utils.aoa_to_sheet(wsData);
        xlsx.utils.book_append_sheet(wb, ws, 'Demo');
        xlsx.writeFile(wb, filePath);
      }

      return res.download(filePath, 'student_demo.xlsx', {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /students-bulk-imports
   * Matches PHP: APIStudentController::bulkImports()
   */
  async bulkImports(req, res, next) {
    try {
      if (!req.file) {
        return responseError(res, [], 'Excel file is required.', 422);
      }

      const { class_id, academic_year, section_id, group, optional_subject } = req.body;
      if (!class_id || !academic_year || !section_id || !group) {
        return responseError(res, [], 'class_id, academic_year, section_id, and group are required.', 422);
      }

      const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const rows = xlsx.utils.sheet_to_json(sheet);

      const success = [];
      const failed = [];
      const password = '12345678';

      for (let index = 0; index < rows.length; index++) {
        const row = rows[index];
        try {
          const mobileNo = row.mobile_no || row.phone;
          
          // Duplicate Phone Check
          if (mobileNo) {
            const existingUser = await User.findOne({ phone: mobileNo });
            if (existingUser) {
              throw new Error(`Duplicate student phone: ${mobileNo}`);
            }
          }

          const studentData = {
            firstName: row.name || row.first_name,
            lastName: row.last_name || '',
            registrationNo: row.registration_no || null,
            group: group,
            fatherName: row.fathers_name || row.father_name || null,
            motherName: row.mothers_name || row.mother_name || null,
            birthday: row.birthday ? new Date(row.birthday) : null,
            gender: row.gender || null,
            religion: row.religion || null,
            address: row.address || null,
            informationSentToName: row.guardian_name || null,
            informationSentToRelation: 'Guardian',
            informationSentToPhone: row.guardian_number || null,
            informationSentToAddress: row.address || null,
          };

          const userData = {
            email: mobileNo || null,
            phone: mobileNo || null,
            password: password,
            roleId: null,
          };

          const sessionData = {
            sessionId: academic_year,
            classId: class_id,
            sectionId: section_id,
            roll: row.roll_no || row.roll || null,
            qrCode: row.qr_code || null,
          };

          await studentService.createStudent(
            studentData,
            userData,
            sessionData,
            [],
            req.instituteId,
            req.branchId
          );

          success.push({
            row: index + 1,
            name: row.name,
            phone: mobileNo,
            roll_no: row.roll_no || row.roll,
            default_password: password,
          });
        } catch (e) {
          failed.push({
            row: index + 1,
            error: e.message,
            data: row,
          });
        }
      }

      return res.status(200).json({
        status: true,
        message: 'Bulk upload completed',
        successful_records: success,
        failed_records: failed,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new StudentController();
