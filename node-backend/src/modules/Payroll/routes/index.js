const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const salaryController = require('../controllers/salaryController');

// Salary routes
router.get('/salaries', protect, salaryController.getAllSalaries);
router.post('/salaries', protect, salaryController.createSalary);
router.put('/salaries/:id', protect, salaryController.updateSalary);
router.delete('/salaries/:id', protect, salaryController.deleteSalary);

module.exports = router;
