const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const bookController = require('../controllers/bookController');
const issueController = require('../controllers/issueController');
const bookCategoryController = require('../controllers/bookCategoryController');

// Book category routes
router.get('/book-categories', protect, bookCategoryController.getAllBookCategories);
router.get('/book-categories/:id', protect, bookCategoryController.getBookCategory);
router.post('/book-categories', protect, bookCategoryController.createBookCategory);
router.put('/book-categories/:id', protect, bookCategoryController.updateBookCategory);
router.delete('/book-categories/:id', protect, bookCategoryController.deleteBookCategory);

// Book routes
router.get('/books', protect, bookController.getAllBooks);
router.get('/books/:id', protect, bookController.getBook);
router.post('/books', protect, bookController.createBook);
router.put('/books/:id', protect, bookController.updateBook);
router.delete('/books/:id', protect, bookController.deleteBook);

// Book issue routes
router.get('/books-issue', protect, issueController.getAllIssues);
router.post('/books-issue', protect, issueController.createIssue);
router.post('/books-return', protect, issueController.returnBook);
router.get('/books-issue-reports', protect, issueController.filterAllIssues);

router.put('/issues/:id/return', protect, issueController.returnBook);
router.delete('/issues/:id', protect, issueController.deleteIssue);

module.exports = router;
