const taskService = require('../services/task.service');

const createTask = async (req, res) => {
  const task = await taskService.createTask(req.user.userId, req.body);

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: { task },
  });
};

const getTasks = async (req, res) => {
  const tasks = await taskService.getTasks(req.user.userId, req.query);

  res.status(200).json({
    success: true,
    message: 'Tasks retrieved successfully',
    data: { tasks },
  });
};

const getTaskById = async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, req.user.userId);

  res.status(200).json({
    success: true,
    message: 'Task retrieved successfully',
    data: { task },
  });
};

const updateTask = async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.user.userId, req.body);

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: { task },
  });
};

const deleteTask = async (req, res) => {
  const result = await taskService.deleteTask(req.params.id, req.user.userId);

  res.status(200).json({
    success: true,
    message: result.message,
    data: { success: result.success },
  });
};

const updateTaskStatus = async (req, res) => {
  const task = await taskService.updateTaskStatus(req.params.id, req.user.userId, req.body.status);

  res.status(200).json({
    success: true,
    message: 'Task status updated successfully',
    data: { task },
  });
};

const addComment = async (req, res) => {
  const task = await taskService.addComment(req.params.id, req.user.userId, req.body.text);

  res.status(200).json({
    success: true,
    message: 'Comment added successfully',
    data: { task },
  });
};

const removeComment = async (req, res) => {
  const task = await taskService.removeComment(req.params.id, req.user.userId, req.params.commentId);

  res.status(200).json({
    success: true,
    message: 'Comment removed successfully',
    data: { task },
  });
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskStatus,
  addComment,
  removeComment,
};
