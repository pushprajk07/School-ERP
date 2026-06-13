const Salary = require('../models/Salary');

// Get all salaries
exports.getAllSalaries = async (req, res, next) => {
  try {
    const salaries = await Salary.find().populate('teacherId');
    res.status(200).json({
      success: true,
      count: salaries.length,
      data: salaries,
    });
  } catch (error) {
    next(error);
  }
};

// Create salary
exports.createSalary = async (req, res, next) => {
  try {
    const salary = await Salary.create(req.body);
    res.status(201).json({ success: true, data: salary });
  } catch (error) {
    next(error);
  }
};

// Update salary
exports.updateSalary = async (req, res, next) => {
  try {
    const salary = await Salary.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('teacherId');
    if (!salary) {
      return res.status(404).json({ success: false, message: 'Salary not found' });
    }
    res.status(200).json({ success: true, data: salary });
  } catch (error) {
    next(error);
  }
};

// Delete salary
exports.deleteSalary = async (req, res, next) => {
  try {
    const salary = await Salary.findByIdAndDelete(req.params.id);
    if (!salary) {
      return res.status(404).json({ success: false, message: 'Salary not found' });
    }
    res.status(200).json({ success: true, message: 'Salary deleted successfully' });
  } catch (error) {
    next(error);
  }
};
