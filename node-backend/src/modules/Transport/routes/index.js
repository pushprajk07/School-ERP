const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const routeController = require('../controllers/routeController');

// Route routes
router.get('/routes', protect, routeController.getAllRoutes);
router.post('/routes', protect, routeController.createRoute);
router.put('/routes/:id', protect, routeController.updateRoute);
router.delete('/routes/:id', protect, routeController.deleteRoute);

module.exports = router;
