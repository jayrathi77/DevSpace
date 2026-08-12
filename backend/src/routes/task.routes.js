const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const {
  validateCreateTask,
  validateUpdateTask,
  validateTaskStatus,
  validateComment,
  validateCommentId,
} = require('../validators/task.validator');
const taskController = require('../controllers/task.controller');

const router = express.Router();

router.post('/', authMiddleware, validateCreateTask, taskController.createTask);
router.get('/', authMiddleware, taskController.getTasks);
router.get('/:id', authMiddleware, taskController.getTaskById);
router.put('/:id', authMiddleware, validateUpdateTask, taskController.updateTask);
router.delete('/:id', authMiddleware, taskController.deleteTask);
router.patch('/:id/status', authMiddleware, validateTaskStatus, taskController.updateTaskStatus);
router.post('/:id/comments', authMiddleware, validateComment, taskController.addComment);
router.delete('/:id/comments/:commentId', authMiddleware, validateCommentId, taskController.removeComment);

module.exports = router;
