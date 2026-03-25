const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// POST /api/ai/chat
router.post('/chat', aiController.generateChatResponse);

// POST /api/ai/itinerary
router.post('/itinerary', aiController.generateItinerary);

module.exports = router;
