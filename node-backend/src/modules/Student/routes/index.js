const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const studentController = require('../controllers/studentController');

// Public Login routes
router.post('/v1/student-login', studentController.studentLogin);

// Protected routes
router.get('/my-profile', protect, studentController.myProfile);
router.post('/profile-update', protect, studentController.profileUpdate);
router.get('/my-subjects', protect, studentController.mySubjects);
router.get('/class-routine', protect, studentController.classRoutine);
router.get('/exam_routine', protect, studentController.examRoutine);
router.get('/library-history', protect, studentController.libraryHistory);
router.get('/my-assignment', protect, studentController.myAssignment);
router.post('/assignments-submit', protect, studentController.submitAssignment);
router.get('/my-syllabus', protect, studentController.mySyllabus);
router.get('/attendance-fine-report', protect, studentController.attendanceReport);
router.get('/payment-fee-info', protect, studentController.paymentFeeInfo);
router.get('/unpaid-info', protect, studentController.unpaidInfo);

module.exports = router;
