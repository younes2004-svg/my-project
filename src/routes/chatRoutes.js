const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

router.post('/message', chatController.processMessage);
router.get('/health', chatController.healthCheck);

module.exports = router;
