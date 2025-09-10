class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const notFound = (_req, _res, next) => {
  next(new AppError('Resource not found', 404));
};

const errorHandler = (err, _req, res, _next) => {
  const { statusCode = 500, message } = err;
  res.status(statusCode).json({
    error: {
      status: statusCode,
      message: statusCode === 500 ? 'Internal server error' : message,
    },
  });
};

module.exports = { AppError, notFound, errorHandler };