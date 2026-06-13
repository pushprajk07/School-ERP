const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const courseController = require('../controllers/courseController');

// Course routes
router.get('/courses', protect, courseController.getAllCourses);
router.post('/courses', protect, courseController.createCourse);
router.put('/courses/:id', protect, courseController.updateCourse);
router.delete('/courses/:id', protect, courseController.deleteCourse);

module.exports = router;
