const OpenAI = require('openai');
const config = require('../config/config');

const openai = new OpenAI({
  apiKey: config.openaiApiKey
});

class ChatController {
  async processMessage(req, res) {
    try {
      const { message } = req.body;
      
      if (!message) {
        return res.status(400).json({
          status: 'error',
          message: 'الرسالة مطلوبة'
        });
      }

      // For now, return a simple response
      // TODO: Implement actual OpenAI integration
      const response = {
        status: 'success',
        message: 'مرحباً! كيف يمكنني مساعدتك اليوم؟'
      };

      res.json(response);
    } catch (error) {
      next(error);
    }
  }

  async healthCheck(req, res) {
    res.json({ status: 'OK' });
  }
}

module.exports = new ChatController();
