const { Task } = require('../models');
const { Op } = require('sequelize');
const { AppError } = require('../utils/errors');

exports.list = async (req, res, next) => {
  try {
    const { completed, priority, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (completed !== undefined) where.completed = completed === 'true';
    if (priority) where.priority = priority;
    if (search) {
      where.title = { [Op.iLike]: `%${search}%` };
    }

    const { count, rows } = await Task.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / limit),
      data: rows,
    });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) throw new AppError('Task not found', 404);
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const [updated] = await Task.update(req.body, {
      where: { id: req.params.id },
      returning: true,
    });
    if (!updated) throw new AppError('Task not found', 404);
    const task = await Task.findByPk(req.params.id);
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const rows = await Task.destroy({ where: { id: req.params.id } });
    if (!rows) throw new AppError('Task not found', 404);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};