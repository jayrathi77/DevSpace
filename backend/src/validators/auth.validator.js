const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const MIN_PASSWORD_LENGTH = 8;

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const validateRegister = (req, res, next) => {
  const { name, email, password, avatar } = req.body || {};
  const errors = [];

  if (typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push('A valid email is required');
  }

  if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
    errors.push(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
  }

  if (avatar !== undefined && avatar !== null && avatar !== '' && typeof avatar !== 'string') {
    errors.push('Avatar must be a string');
  } else if (typeof avatar === 'string' && avatar !== '' && !isValidUrl(avatar)) {
    errors.push('Avatar must be a valid URL');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  return next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body || {};
  const errors = [];

  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push('A valid email is required');
  }

  if (typeof password !== 'string' || password.length === 0) {
    errors.push('Password is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  req.body.email = email.trim().toLowerCase();
  return next();
};

module.exports = {
  validateRegister,
  validateLogin,
};
