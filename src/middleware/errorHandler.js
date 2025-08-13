const { formatError } = require('../utils/helpers');

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  // Handle OpenAI specific errors
  if (err.name === 'OpenAIError') {
    return res.status(503).json(formatError({
      message: 'عذراً، هناك مشكلة في خدمة الذكاء الاصطناعي'
    }));
  }

  // Handle validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json(formatError(err));
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json(formatError(err, true));
};

module.exports = errorHandler;
