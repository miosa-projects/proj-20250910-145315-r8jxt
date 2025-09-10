const Joi = require('joi');
const { AppError } = require('./errors');

const uuidSchema = Joi.string().uuid().required();

const createTaskSchema = Joi.object({
  title: Joi.string().min(1).max(255).required(),
  description: Joi.string().max(2000).optional(),
  completed: Joi.boolean().optional(),
  priority: Joi.string().valid('low', 'medium', 'high').optional(),
  dueDate: Joi.date().iso().optional(),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().min(1).max(255).optional(),
  description: Joi.string().max(2000).optional(),
  completed: Joi.boolean().optional(),
  priority: Joi.string().valid('low', 'medium', 'high').optional(),
  dueDate: Joi.date().iso().optional(),
}).min(1);

exports.uuidParam = (req, _res, next) => {
  const { error } = uuidSchema.validate(req.params.id);
  if (error) return next(new AppError('Invalid UUID', 400));
  next();
};

exports.createTask = (req, _res, next) => {
  const { error } = createTaskSchema.validate(req.body);
  if (error) return next(new AppError(error.details[0].message, 400));
  next();
};

exports.updateTask = (req, _res, next) => {
  const { error } = updateTaskSchema.validate(req.body);
  if (error) return next(new AppError(error.details[0].message, 400));
  next();
};