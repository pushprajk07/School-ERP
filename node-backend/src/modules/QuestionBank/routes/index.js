const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const questionController = require('../controllers/questionController');

// Question routes
router.get('/questions', protect, questionController.getAllQuestions);
router.post('/questions', protect, questionController.createQuestion);
router.put('/questions/:id', protect, questionController.updateQuestion);
router.delete('/questions/:id', protect, questionController.deleteQuestion);

module.exports = router;
