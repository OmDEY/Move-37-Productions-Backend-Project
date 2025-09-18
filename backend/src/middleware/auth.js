const jwt = require('jsonwebtoken');
const createError = require('http-errors');

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return next(createError(401, 'Authorization header missing'));

  const token = authHeader.split(' ')[1];
  if (!token) return next(createError(401, 'Token missing'));

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // { id, email }
    next();
  } catch (err) {
    next(createError(401, 'Invalid token'));
  }
};

module.exports = auth;
