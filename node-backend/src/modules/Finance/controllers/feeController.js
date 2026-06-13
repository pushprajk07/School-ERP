const Fee = require('../models/Fee');

// Get all fees
exports.getAllFees = async (req, res, next) => {
  try {
    const fees = await Fee.find().populate('studentId');
    res.status(200).json({
      success: true,
      count: fees.length,
      data: fees,
    });
  } catch (error) {
    next(error);
  }
};

// Get fees by student
exports.getFeesByStudent = async (req, res, next) => {
  try {
    const fees = await Fee.find({ studentId: req.params.studentId }).populate('studentId');
    res.status(200).json({
      success: true,
      count: fees.length,
      data: fees,
    });
  } catch (error) {
    next(error);
  }
};

// Create fee
exports.createFee = async (req, res, next) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json({ success: true, data: fee });
  } catch (error) {
    next(error);
  }
};

// Update fee
exports.updateFee = async (req, res, next) => {
  try {
    const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('studentId');
    if (!fee) {
      return res.status(404).json({ success: false, message: 'Fee not found' });
    }
    res.status(200).json({ success: true, data: fee });
  } catch (error) {
    next(error);
  }
};

// Delete fee
exports.deleteFee = async (req, res, next) => {
  try {
    const fee = await Fee.findByIdAndDelete(req.params.id);
    if (!fee) {
      return res.status(404).json({ success: false, message: 'Fee not found' });
    }
    res.status(200).json({ success: true, message: 'Fee deleted successfully' });
  } catch (error) {
    next(error);
  }
};
