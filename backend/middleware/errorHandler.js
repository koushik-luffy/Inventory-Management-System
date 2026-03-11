const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // Log internally
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    // Do not expose details in production
    // details: process.env.NODE_ENV === 'development' ? err : {}
  });
};

module.exports = { errorHandler };
