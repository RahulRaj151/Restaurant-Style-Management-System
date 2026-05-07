const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.name === 'ValidationError' ? 400 : 500;
  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Server error'
  });
};

export default errorHandler;
