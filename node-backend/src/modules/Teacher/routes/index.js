const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const teacherController = require('../controllers/teacherController');

// Public Login routes
router.post('/v1/teacher-login', teacherController.teacherLogin);

// Protected routes
router.get('/my-profile', protect, teacherController.myProfile);
router.post('/profile-update', protect, teacherController.profileUpdate);
router.get('/class-schedule', protect, teacherController.classSchedule);
router.get('/assignments', protect, teacherController.assignments);
router.post('/create-assignment', protect, teacherController.createAssignment);
router.get('/class-lessons', protect, teacherController.classLessons);
router.get('/prayer', protect, teacherController.prayer);

module.exports = router;
