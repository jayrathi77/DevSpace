const mongoose = require('mongoose');
const Task = require('../models/Task');
const Project = require('../models/Project');
const User = require('../models/User');

const TASK_STATUSES = ['backlog', 'todo', 'in_progress', 'code_review', 'done'];
const PRIORITIES = ['low', 'medium', 'high'];
const ALLOWED_UPDATE_FIELDS = ['title', 'description', 'assignedTo', 'status', 'priority', 'dueDate'];

const createError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const isValidObjectId = (value) => mongoose.Types.ObjectId.isValid(value);

const populateTask = (query) =>
  query
    .populate('project', 'name')
    .populate('assignedTo', 'name email avatar')
    .populate('createdBy', 'name email avatar')
    .populate('comments.user', 'name email avatar');

const getProjectAccess = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw createError(404, 'Project not found');
  }

  const isOwner = project.owner.toString() === userId;
  const isMember = project.members.some((id) => id.toString() === userId);

  return { project, isOwner, isMember };
};

const refreshProjectProgress = async (projectId) => {
  const total = await Task.countDocuments({ project: projectId });
  if (total === 0) {
    await Project.findByIdAndUpdate(projectId, { progress: 0 });
    return 0;
  }

  const done = await Task.countDocuments({ project: projectId, status: 'done' });
  const progress = Math.round((done / total) * 100);
  await Project.findByIdAndUpdate(projectId, { progress });
  return progress;
};

const createTask = async (userId, taskData) => {
  const { title, description, project, assignedTo, status, priority, dueDate } = taskData;

  const access = await getProjectAccess(project, userId);
  if (!access.isOwner && !access.isMember) {
    throw createError(403, 'You do not have access to this project');
  }

  if (assignedTo) {
    if (!isValidObjectId(assignedTo)) {
      throw createError(400, 'assignedTo must be a valid user ID');
    }
    const assignee = await User.findById(assignedTo);
    if (!assignee) {
      throw createError(404, 'Assigned user not found');
    }
    const isProjectMember = access.project.members.some((id) => id.toString() === assignedTo);
    const isProjectOwner = access.project.owner.toString() === assignedTo;
    if (!isProjectMember && !isProjectOwner) {
      throw createError(403, 'Assigned user must be a member of the project');
    }
  }

  const task = await Task.create({
    title,
    description,
    project,
    assignedTo,
    createdBy: userId,
    status,
    priority,
    dueDate,
  });

  await refreshProjectProgress(project);
  return populateTask(Task.findById(task._id));
};

const getTasks = async (userId, filters = {}) => {
  const accessibleProjects = await Project.find({ $or: [{ owner: userId }, { members: userId }] }).distinct('_id');

  const query = { project: { $in: accessibleProjects } };

  if (filters.project !== undefined) {
    if (!isValidObjectId(filters.project)) {
      throw createError(400, 'Project filter must be a valid ObjectId');
    }
    query.project = filters.project;
  }

  if (filters.status !== undefined) {
    if (!TASK_STATUSES.includes(filters.status)) {
      throw createError(400, 'Invalid status filter');
    }
    query.status = filters.status;
  }

  if (filters.priority !== undefined) {
    if (!PRIORITIES.includes(filters.priority)) {
      throw createError(400, 'Invalid priority filter');
    }
    query.priority = filters.priority;
  }

  if (filters.assignedTo !== undefined) {
    if (!isValidObjectId(filters.assignedTo)) {
      throw createError(400, 'assignedTo filter must be a valid ObjectId');
    }
    query.assignedTo = filters.assignedTo;
  }

  const sort = filters.sortBy === 'dueDate' ? { dueDate: 1 } : { createdAt: -1 };
  return populateTask(Task.find(query).sort(sort));
};

const getTaskById = async (taskId, userId) => {
  if (!isValidObjectId(taskId)) {
    throw createError(404, 'Task not found');
  }

  const task = await populateTask(Task.findById(taskId));
  if (!task) {
    throw createError(404, 'Task not found');
  }

  const access = await getProjectAccess(task.project._id.toString(), userId);
  if (!access.isOwner && !access.isMember) {
    throw createError(403, 'You do not have access to this project');
  }

  return task;
};

const updateTask = async (taskId, userId, updateData) => {
  if (!isValidObjectId(taskId)) {
    throw createError(404, 'Task not found');
  }

  const task = await Task.findById(taskId);
  if (!task) {
    throw createError(404, 'Task not found');
  }

  const access = await getProjectAccess(task.project.toString(), userId);
  const isOwner = access.isOwner;
  const isAssignedMember = access.isMember && task.assignedTo && task.assignedTo.toString() === userId;

  if (!isOwner && !isAssignedMember) {
    throw createError(403, 'You are not authorized to update this task');
  }

  if (!isOwner && updateData.assignedTo !== undefined) {
    throw createError(403, 'Only the project owner can reassign tasks');
  }

  if (updateData.assignedTo !== undefined) {
    if (!isValidObjectId(updateData.assignedTo)) {
      throw createError(400, 'assignedTo must be a valid user ID');
    }
    const assignee = await User.findById(updateData.assignedTo);
    if (!assignee) {
      throw createError(404, 'Assigned user not found');
    }
    const isProjectMember = access.project.members.some((id) => id.toString() === updateData.assignedTo);
    const isProjectOwner = access.project.owner.toString() === updateData.assignedTo;
    if (!isProjectMember && !isProjectOwner) {
      throw createError(403, 'Assigned user must be a member of the project');
    }
  }

  const update = {};
  for (const field of ALLOWED_UPDATE_FIELDS) {
    if (updateData[field] !== undefined) {
      update[field] = updateData[field];
    }
  }

  const updated = await Task.findByIdAndUpdate(taskId, { $set: update }, { returnDocument: 'after', runValidators: true });

  if (update.status !== undefined) {
    await refreshProjectProgress(task.project.toString());
  }

  return populateTask(Task.findById(updated._id));
};

const deleteTask = async (taskId, userId) => {
  if (!isValidObjectId(taskId)) {
    throw createError(404, 'Task not found');
  }

  const task = await Task.findById(taskId);
  if (!task) {
    throw createError(404, 'Task not found');
  }

  const access = await getProjectAccess(task.project.toString(), userId);
  const isCreator = task.createdBy.toString() === userId;

  if (!access.isOwner && !isCreator) {
    throw createError(403, 'Only the project owner or task creator can delete this task');
  }

  await Task.findByIdAndDelete(taskId);
  await refreshProjectProgress(task.project.toString());

  return { success: true, message: 'Task deleted successfully' };
};

const updateTaskStatus = async (taskId, userId, status) => {
  if (!isValidObjectId(taskId)) {
    throw createError(404, 'Task not found');
  }

  if (!TASK_STATUSES.includes(status)) {
    throw createError(400, 'Invalid task status');
  }

  const task = await Task.findById(taskId);
  if (!task) {
    throw createError(404, 'Task not found');
  }

  const access = await getProjectAccess(task.project.toString(), userId);
  const isAssignedMember = access.isMember && task.assignedTo && task.assignedTo.toString() === userId;

  if (!access.isOwner && !isAssignedMember) {
    throw createError(403, 'You are not authorized to update this task status');
  }

  const updated = await Task.findByIdAndUpdate(taskId, { $set: { status } }, { returnDocument: 'after', runValidators: true });
  await refreshProjectProgress(task.project.toString());

  return populateTask(Task.findById(updated._id));
};

const addComment = async (taskId, userId, text) => {
  if (!isValidObjectId(taskId)) {
    throw createError(404, 'Task not found');
  }

  if (typeof text !== 'string' || text.trim().length === 0) {
    throw createError(400, 'Comment text is required and cannot be empty');
  }

  const task = await Task.findById(taskId);
  if (!task) {
    throw createError(404, 'Task not found');
  }

  const access = await getProjectAccess(task.project.toString(), userId);
  if (!access.isOwner && !access.isMember) {
    throw createError(403, 'You do not have access to this project');
  }

  const updated = await Task.findByIdAndUpdate(
    taskId,
    { $push: { comments: { user: userId, text: text.trim() } } },
    { returnDocument: 'after', runValidators: true }
  );

  return populateTask(Task.findById(updated._id));
};

const removeComment = async (taskId, userId, commentId) => {
  if (!isValidObjectId(taskId) || !isValidObjectId(commentId)) {
    throw createError(400, 'Invalid task or comment ID');
  }

  const task = await Task.findById(taskId);
  if (!task) {
    throw createError(404, 'Task not found');
  }

  const access = await getProjectAccess(task.project.toString(), userId);

  const comment = task.comments.find((c) => c._id.toString() === commentId);
  if (!comment) {
    throw createError(404, 'Comment not found');
  }

  const isCommentOwner = comment.user.toString() === userId;
  const isProjectOwner = access.project.owner.toString() === userId;
  if (!isCommentOwner && !isProjectOwner) {
    throw createError(403, 'Only the comment owner or project owner can remove this comment');
  }

  const updated = await Task.findByIdAndUpdate(
    taskId,
    { $pull: { comments: { _id: commentId } } },
    { returnDocument: 'after', runValidators: true }
  );

  return populateTask(Task.findById(updated._id));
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
  refreshProjectProgress,
};
