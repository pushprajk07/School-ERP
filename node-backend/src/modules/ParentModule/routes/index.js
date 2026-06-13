const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const parentController = require('../controllers/parentController');

// Parent routes
router.get('/parents', protect, parentController.getAllParents);
router.post('/parents', protect, parentController.createParent);
router.put('/parents/:id', protect, parentController.updateParent);
router.delete('/parents/:id', protect, parentController.deleteParent);

module.exports = router;
