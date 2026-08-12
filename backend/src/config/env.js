const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is required but was not set. Check your .env file.');
}

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is required but was not set. Check your .env file.');
}

const config = {
  port: PORT,
  mongodbUri: MONGODB_URI,
  jwtSecret: JWT_SECRET,
  jwtExpiresIn: JWT_EXPIRES_IN,
};

module.exports = config;
