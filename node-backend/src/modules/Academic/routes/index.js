const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

// Controllers
const academicYearController = require('../controllers/academicYearController');
const branchController = require('../controllers/branchController');
const classController = require('../controllers/classController');
const departmentController = require('../controllers/departmentController');
const periodController = require('../controllers/periodController');
const sectionController = require('../controllers/sectionController');
const studentCategoryController = require('../controllers/studentCategoryController');
const studentController = require('../controllers/studentController');
const subjectController = require('../controllers/subjectController');
const teacherController = require('../controllers/teacherController');
const attendanceController = require('../controllers/attendanceController');
const lookupController = require('../controllers/lookupController');

// Validators & Middleware
const { handleValidation } = require('../validators/validationMiddleware');
const { academicYearCreateRules, academicYearUpdateRules, academicYearIdParam } = require('../validators/academicYearValidator');
const { branchCreateRules, branchUpdateRules, branchIdParam } = require('../validators/branchValidator');
const { classCreateRules, classUpdateRules, classIdParam } = require('../validators/classValidator');
const { departmentCreateRules, departmentUpdateRules, departmentIdParam } = require('../validators/departmentValidator');
const { periodCreateRules, periodUpdateRules, periodIdParam } = require('../validators/periodValidator');
const { sectionCreateRules, sectionUpdateRules, sectionIdParam } = require('../validators/sectionValidator');
const { studentCategoryCreateRules, studentCategoryUpdateRules, studentCategoryIdParam } = require('../validators/studentCategoryValidator');
const { studentCreateRules, studentUpdateRules, studentIdParam } = require('../validators/studentValidator');
const { subjectCreateRules, subjectUpdateRules, subjectIdParam } = require('../validators/subjectValidator');
const { teacherCreateRules, teacherUpdateRules, teacherIdParam } = require('../validators/teacherValidator');

// ==========================================
// Academic Configuration (Sessions)
// ==========================================
router.get('/sessions', protect, academicYearController.index);
router.post('/sessions', protect, academicYearCreateRules, handleValidation, academicYearController.store);
router.get('/sessions/:id', protect, academicYearIdParam, handleValidation, academicYearController.show);
router.put('/sessions/:id', protect, academicYearIdParam, academicYearUpdateRules, handleValidation, academicYearController.update);
router.delete('/sessions/:id', protect, academicYearIdParam, handleValidation, academicYearController.destroy);

// ==========================================
// Branches
// ==========================================
router.get('/branches', protect, branchController.index);
router.post('/branches', protect, branchCreateRules, handleValidation, branchController.store);
router.get('/branches/:id', protect, branchIdParam, handleValidation, branchController.show);
router.put('/branches/:id', protect, branchIdParam, branchUpdateRules, handleValidation, branchController.update);
router.delete('/branches/:id', protect, branchIdParam, handleValidation, branchController.destroy);

// ==========================================
// Departments
// ==========================================
router.get('/departments', protect, departmentController.index);
router.post('/departments', protect, departmentCreateRules, handleValidation, departmentController.store);
router.get('/departments/:id', protect, departmentIdParam, handleValidation, departmentController.show);
router.put('/departments/:id', protect, departmentIdParam, departmentUpdateRules, handleValidation, departmentController.update);
router.delete('/departments/:id', protect, departmentIdParam, handleValidation, departmentController.destroy);

// ==========================================
// Classes
// ==========================================
// Support both plural and singular routes for full compatibility
router.get('/class', protect, classController.index);
router.get('/classes', protect, classController.index);
router.post('/class', protect, classCreateRules, handleValidation, classController.store);
router.post('/classes', protect, classCreateRules, handleValidation, classController.store);
router.get('/class/:id', protect, classIdParam, handleValidation, classController.show);
router.get('/classes/:id', protect, classIdParam, handleValidation, classController.show);
router.put('/class/:id', protect, classIdParam, classUpdateRules, handleValidation, classController.update);
router.put('/classes/:id', protect, classIdParam, classUpdateRules, handleValidation, classController.update);
router.delete('/class/:id', protect, classIdParam, handleValidation, classController.destroy);
router.delete('/classes/:id', protect, classIdParam, handleValidation, classController.destroy);

// ==========================================
// Sections
// ==========================================
router.get('/sections', protect, sectionController.index);
router.post('/sections', protect, sectionCreateRules, handleValidation, sectionController.store);
router.get('/sections/:id', protect, sectionIdParam, handleValidation, sectionController.show);
router.put('/sections/:id', protect, sectionIdParam, sectionUpdateRules, handleValidation, sectionController.update);
router.delete('/sections/:id', protect, sectionIdParam, handleValidation, sectionController.destroy);

// ==========================================
// Periods
// ==========================================
router.get('/periods', protect, periodController.index);
router.post('/periods', protect, periodCreateRules, handleValidation, periodController.store);
router.get('/periods/:id', protect, periodIdParam, handleValidation, periodController.show);
router.put('/periods/:id', protect, periodIdParam, periodUpdateRules, handleValidation, periodController.update);
router.delete('/periods/:id', protect, periodIdParam, handleValidation, periodController.destroy);

// ==========================================
// Subjects
// ==========================================
router.get('/subjects', protect, subjectController.index);
router.post('/subjects', protect, subjectCreateRules, handleValidation, subjectController.store);
router.get('/subjects/:id', protect, subjectIdParam, handleValidation, subjectController.show);
router.put('/subjects/:id', protect, subjectIdParam, subjectUpdateRules, handleValidation, subjectController.update);
router.delete('/subjects/:id', protect, subjectIdParam, handleValidation, subjectController.destroy);

// ==========================================
// Student Categories
// ==========================================
router.get('/student-categories', protect, studentCategoryController.index);
router.post('/student-categories', protect, studentCategoryCreateRules, handleValidation, studentCategoryController.store);
router.get('/student-categories/:id', protect, studentCategoryIdParam, handleValidation, studentCategoryController.show);
router.put('/student-categories/:id', protect, studentCategoryIdParam, studentCategoryUpdateRules, handleValidation, studentCategoryController.update);
router.delete('/student-categories/:id', protect, studentCategoryIdParam, handleValidation, studentCategoryController.destroy);

// ==========================================
// Teachers
// ==========================================
router.get('/teachers', protect, teacherController.index);
router.post('/teachers', protect, teacherCreateRules, handleValidation, teacherController.store);
router.get('/teachers/:id', protect, teacherIdParam, handleValidation, teacherController.show);
router.put('/teachers/:id', protect, teacherIdParam, teacherUpdateRules, handleValidation, teacherController.update);
router.delete('/teachers/:id', protect, teacherIdParam, handleValidation, teacherController.destroy);
router.put('/teachers/:id/enable', protect, teacherIdParam, handleValidation, teacherController.statusEnable);
router.put('/teachers/:id/disable', protect, teacherIdParam, handleValidation, teacherController.statusDisable);
router.post('/teachers/bulk-delete', protect, teacherController.bulkDelete);

// ==========================================
// Students
// ==========================================
router.get('/students', protect, studentController.index);
router.post('/students', protect, studentCreateRules, handleValidation, studentController.store);
router.get('/students/:id', protect, studentIdParam, handleValidation, studentController.show);
router.put('/students/:id', protect, studentIdParam, studentUpdateRules, handleValidation, studentController.update);
router.delete('/students/:id', protect, studentIdParam, handleValidation, studentController.destroy);

// Special Student Endpoints (matching PHP)
router.get('/students-status', protect, studentController.updateStatus);
router.post('/students-status', protect, studentController.updateStatus); // Support POST too
router.post('/student-branch-migration', protect, studentController.studentBranchMigration);
router.get('/students-bulk-imports-download-file', protect, studentController.downloadDemoFile);
router.post('/students-bulk-imports', protect, upload.single('file'), studentController.bulkImports);

// ==========================================
// Student Attendance (remains supported)
// ==========================================
router.get('/attendance', protect, attendanceController.getAllAttendance);
router.get('/attendance/date', protect, attendanceController.getAttendanceByDate);
router.post('/attendance', protect, attendanceController.createAttendance);
router.post('/attendance/bulk', protect, attendanceController.bulkCreateAttendance);
router.put('/attendance/:id', protect, attendanceController.updateAttendance);
router.delete('/attendance/:id', protect, attendanceController.deleteAttendance);

// ==========================================
// Aggregate Lookup Endpoints (APIGetAllIndex)
// ==========================================
router.get('/get-classes', protect, lookupController.getClasses);
router.get('/get-sections', protect, lookupController.getSections);
router.get('/get-section/:classId', protect, lookupController.classWiseSection);
router.get('/get-groups', protect, lookupController.getGroups);
router.get('/get-group/:groupId', protect, lookupController.groupWiseSection);
router.get('/get-periods', protect, lookupController.getPeriods);
router.get('/get-subjects', protect, lookupController.getSubjects);
router.get('/get-subject/:classId', protect, lookupController.classWiseSubjects);
router.get('/get-students', protect, lookupController.getStudentsByClassSectionGroup);
router.get('/get-teachers', protect, lookupController.getTeachers);
router.get('/get-staffs', protect, lookupController.getStaffs);
router.get('/get-books', protect, lookupController.getBooks);
router.get('/get-library-members', protect, lookupController.getLibraryMembers);
router.get('/at-a-glance', protect, lookupController.atAGlance);

module.exports = router;
