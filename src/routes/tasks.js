const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const validator = require('../utils/validator');

router.get('/', taskController.list);
router.post('/', validator.createTask, taskController.create);
router.get('/:id', validator.uuidParam, taskController.get);
router.put('/:id', validator.updateTask, taskController.update);
router.delete('/:id', validator.uuidParam, taskController.remove);

module.exports = router;