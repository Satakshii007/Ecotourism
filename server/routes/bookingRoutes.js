const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getBookings } = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getMyBookings);
router.get('/', protect, admin, getBookings);

module.exports = router;
