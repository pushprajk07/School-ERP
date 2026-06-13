const Issue = require('../models/Issue');

// Get all issues
exports.getAllIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find()
      .populate('bookId')
      .populate('studentId');
    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues,
    });
  } catch (error) {
    next(error);
  }
};

// Get filtered issue reports
exports.filterAllIssues = async (req, res, next) => {
  try {
    const query = {};

    if (req.query.studentId) {
      query.studentId = req.query.studentId;
    }
    if (req.query.bookId) {
      query.bookId = req.query.bookId;
    }
    if (req.query.status) {
      query.status = req.query.status;
    }

    const issues = await Issue.find(query)
      .populate('bookId')
      .populate('studentId');

    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues,
    });
  } catch (error) {
    next(error);
  }
};

// Create issue
exports.createIssue = async (req, res, next) => {
  try {
    const issue = await Issue.create(req.body);
    res.status(201).json({ success: true, data: issue });
  } catch (error) {
    next(error);
  }
};

// Return book (update issue)
exports.returnBook = async (req, res, next) => {
  try {
    const issueId = req.params.id || req.body.issueId;

    if (!issueId) {
      return res.status(400).json({ success: false, message: 'Issue ID is required to return the book' });
    }

    const issue = await Issue.findByIdAndUpdate(
      issueId,
      {
        returnDate: new Date(),
        status: 'Returned',
      },
      { new: true }
    )
      .populate('bookId')
      .populate('studentId');
    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }
    res.status(200).json({ success: true, data: issue });
  } catch (error) {
    next(error);
  }
};

// Delete issue
exports.deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }
    res.status(200).json({ success: true, message: 'Issue deleted successfully' });
  } catch (error) {
    next(error);
  }
};
