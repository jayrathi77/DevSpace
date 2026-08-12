const { registerUser, loginUser } = require('../services/auth.service');
const User = require('../models/User');

const register = async (req, res) => {
  const { name, email, password, avatar } = req.body;
  const { user, token } = await registerUser({ name, email, password, avatar });

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: { user, token },
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const { user, token } = await loginUser({ email, password });

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: { user, token },
  });
};

const getCurrentUser = async (req, res) => {
  const userId = req.user?.userId;

  const user = await User.findById(userId);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: 'Current user retrieved successfully',
    data: { user: user.toJSON() },
  });
};

module.exports = {
  register,
  login,
  getCurrentUser,
};
