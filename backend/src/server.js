const app = require('./app');
const connectDB = require('./config/db');
const { port } = require('./config/env');

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`DevSpace backend running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start DevSpace backend:', error.message);
    process.exit(1);
  }
};

startServer();
