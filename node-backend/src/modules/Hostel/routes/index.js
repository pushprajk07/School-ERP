const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const hostelController = require('../controllers/hostelController');
const roomController = require('../controllers/roomController');

// Hostel routes
router.get('/hostels', protect, hostelController.getAllHostels);
router.post('/hostels', protect, hostelController.createHostel);
router.put('/hostels/:id', protect, hostelController.updateHostel);
router.delete('/hostels/:id', protect, hostelController.deleteHostel);

// Room routes
router.get('/rooms', protect, roomController.getAllRooms);
router.post('/rooms', protect, roomController.createRoom);
router.put('/rooms/:id', protect, roomController.updateRoom);
router.delete('/rooms/:id', protect, roomController.deleteRoom);

module.exports = router;
