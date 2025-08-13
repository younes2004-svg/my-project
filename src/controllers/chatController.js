const OpenAI = require('openai');
const config = require('../config/config');
const { formatError, validateApiKey, sanitizeInput } = require('../utils/helpers');

if (!validateApiKey(config.openaiApiKey)) {
  throw new Error('Invalid OpenAI API key configuration');
}

const openai = new OpenAI({
  apiKey: config.openaiApiKey
});

class ChatController {
  async processMessage(req, res, next) {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({
          status: 'error',
          message: 'الرسالة مطلوبة وتجب أن تكون نصاً'
        });
      }

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "أنت مساعد ذكي يدعى Youni. تجيب باللغة العربية وتساعد المستخدمين في مختلف المهام."
          },
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
        top_p: 1,
      });

      const aiResponse = completion.choices[0]?.message?.content || 'عذراً، لم أستطع فهم رسالتك. هل يمكنك إعادة صياغتها؟';

      res.json({
        status: 'success',
        message: aiResponse
      });
    } catch (error) {
      console.error('OpenAI API Error:', error);
      next(error);
    }
  }

  async healthCheck(req, res) {
    try {
      await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: "test" }],
        max_tokens: 1
      });
      res.json({ status: 'OK', openai: 'Connected' });
    } catch (error) {
      res.status(503).json({ 
        status: 'error',
        message: 'OpenAI service unavailable',
        detail: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
}

module.exports = new ChatController();
