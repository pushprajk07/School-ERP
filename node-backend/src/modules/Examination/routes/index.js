const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const examController = require('../controllers/examController');
const resultController = require('../controllers/resultController');

// Exam routes
router.get('/exams', protect, examController.getAllExams);
router.get('/exams/:id', protect, examController.getExam);
router.post('/exams', protect, examController.createExam);
router.put('/exams/:id', protect, examController.updateExam);
router.delete('/exams/:id', protect, examController.deleteExam);

// Result routes
router.get('/results', protect, resultController.getAllResults);
router.get('/results/student/:studentId', protect, resultController.getResultsByStudent);
router.post('/results', protect, resultController.createResult);
router.put('/results/:id', protect, resultController.updateResult);
router.delete('/results/:id', protect, resultController.deleteResult);

module.exports = router;
