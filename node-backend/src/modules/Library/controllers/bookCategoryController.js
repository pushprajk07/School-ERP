const BookCategory = require('../models/BookCategory');

// Get all book categories
exports.getAllBookCategories = async (req, res, next) => {
  try {
    const categories = await BookCategory.find();
    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single book category
exports.getBookCategory = async (req, res, next) => {
  try {
    const category = await BookCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.status(200).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

// Create a book category
exports.createBookCategory = async (req, res, next) => {
  try {
    const category = await BookCategory.create(req.body);
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

// Update a book category
exports.updateBookCategory = async (req, res, next) => {
  try {
    const category = await BookCategory.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.status(200).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

// Delete a book category
exports.deleteBookCategory = async (req, res, next) => {
  try {
    const category = await BookCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.status(200).json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    next(error);
  }
};
