const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || err.status || 500;

  if (status >= 500) {
    console.error('Unhandled error:', err);
  }

  res.status(status).json({
    success: false,
    message:
      status >= 500
        ? 'Internal server error'
        : err.message || 'Something went wrong',
  });
};

module.exports = errorHandler;
