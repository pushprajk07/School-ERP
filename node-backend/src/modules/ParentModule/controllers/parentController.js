const Parent = require('../models/Parent');

// Get all parents
exports.getAllParents = async (req, res, next) => {
  try {
    const parents = await Parent.find().populate('studentIds');
    res.status(200).json({
      success: true,
      count: parents.length,
      data: parents,
    });
  } catch (error) {
    next(error);
  }
};

// Create parent
exports.createParent = async (req, res, next) => {
  try {
    const parent = await Parent.create(req.body);
    res.status(201).json({ success: true, data: parent });
  } catch (error) {
    next(error);
  }
};

// Update parent
exports.updateParent = async (req, res, next) => {
  try {
    const parent = await Parent.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('studentIds');
    if (!parent) {
      return res.status(404).json({ success: false, message: 'Parent not found' });
    }
    res.status(200).json({ success: true, data: parent });
  } catch (error) {
    next(error);
  }
};

// Delete parent
exports.deleteParent = async (req, res, next) => {
  try {
    const parent = await Parent.findByIdAndDelete(req.params.id);
    if (!parent) {
      return res.status(404).json({ success: false, message: 'Parent not found' });
    }
    res.status(200).json({ success: true, message: 'Parent deleted successfully' });
  } catch (error) {
    next(error);
  }
};
