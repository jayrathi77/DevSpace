const { verifyToken } = require('../utils/jwt');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    const error = new Error('Authentication required');
    error.statusCode = 401;
    return next(error);
  }

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer' || !parts[1]) {
    const error = new Error('Invalid authorization header');
    error.statusCode = 401;
    return next(error);
  }

  const token = parts[1];

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    const error = new Error('Invalid or expired token');
    error.statusCode = 401;
    return next(error);
  }

  req.user = payload;
  return next();
};

module.exports = authMiddleware;
