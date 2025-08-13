/**
 * Format error messages for consistent error handling
 */
const formatError = (error, includeStack = false) => {
  return {
    status: 'error',
    message: error.message || 'حدث خطأ غير متوقع',
    ...(includeStack && process.env.NODE_ENV === 'development' && { stack: error.stack })
  };
};

/**
 * Validate OpenAI API key format
 */
const validateApiKey = (apiKey) => {
  return typeof apiKey === 'string' && 
         apiKey.startsWith('sk-') && 
         apiKey.length > 20;
};

/**
 * Sanitize user input
 */
const sanitizeInput = (text) => {
  if (typeof text !== 'string') return '';
  return text
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML
    .slice(0, 1000);      // Limit length
};

module.exports = {
  formatError,
  validateApiKey,
  sanitizeInput
};
