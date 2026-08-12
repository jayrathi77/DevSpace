const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/password');
const { generateToken } = require('../utils/jwt');

const createError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const sanitizeUser = (user) => user.toJSON();

const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw createError(400, 'Name, email, and password are required');
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw createError(409, 'User with this email already exists');
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
  });

  const token = generateToken({ userId: user._id.toString(), role: user.role });

  return { user: sanitizeUser(user), token };
};

const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw createError(400, 'Email and password are required');
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    throw createError(401, 'Invalid email or password');
  }

  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw createError(401, 'Invalid email or password');
  }

  const token = generateToken({ userId: user._id.toString(), role: user.role });

  return { user: sanitizeUser(user), token };
};

module.exports = {
  registerUser,
  loginUser,
};
