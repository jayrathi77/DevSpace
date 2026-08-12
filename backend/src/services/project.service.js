const mongoose = require('mongoose');
const Project = require('../models/Project');
const User = require('../models/User');

const createError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const isValidObjectId = (value) => mongoose.Types.ObjectId.isValid(value);

const populateProject = (query) =>
  query.populate('owner', 'name email avatar').populate('members', 'name email avatar');

const createProject = async (userId, projectData) => {
  const { name, description, members, status, progress, technologies, deadline } = projectData;

  if (members && members.length > 0) {
    if (!members.every(isValidObjectId)) {
      throw createError(400, 'Members must be valid user IDs');
    }
    const memberCount = await User.countDocuments({ _id: { $in: members } });
    if (memberCount !== members.length) {
      throw createError(404, 'One or more members do not exist');
    }
  }

  const project = await Project.create({
    name,
    description,
    owner: userId,
    members: members || [],
    status,
    progress,
    technologies,
    deadline,
  });

  return populateProject(Project.findById(project._id));
};

const getProjects = async (userId) => {
  return populateProject(
    Project.find({ $or: [{ owner: userId }, { members: userId }] }).sort({ createdAt: -1 })
  );
};

const getProjectById = async (projectId, userId) => {
  if (!isValidObjectId(projectId)) {
    throw createError(404, 'Project not found');
  }

  const project = await populateProject(Project.findById(projectId));
  if (!project) {
    throw createError(404, 'Project not found');
  }

  const isOwner = project.owner._id.toString() === userId;
  const isMember = project.members.some((member) => member._id.toString() === userId);
  if (!isOwner && !isMember) {
    throw createError(403, 'You do not have access to this project');
  }

  return project;
};

const updateProject = async (projectId, userId, updateData) => {
  if (!isValidObjectId(projectId)) {
    throw createError(404, 'Project not found');
  }

  const project = await Project.findById(projectId);
  if (!project) {
    throw createError(404, 'Project not found');
  }

  if (project.owner.toString() !== userId) {
    throw createError(403, 'Only the project owner can update this project');
  }

  const allowedFields = ['name', 'description', 'status', 'progress', 'technologies', 'deadline'];
  const update = {};
  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      update[field] = updateData[field];
    }
  }

  const updated = await Project.findByIdAndUpdate(projectId, { $set: update }, { returnDocument: 'after', runValidators: true });
  return populateProject(Project.findById(updated._id));
};

const deleteProject = async (projectId, userId) => {
  if (!isValidObjectId(projectId)) {
    throw createError(404, 'Project not found');
  }

  const project = await Project.findById(projectId);
  if (!project) {
    throw createError(404, 'Project not found');
  }

  if (project.owner.toString() !== userId) {
    throw createError(403, 'Only the project owner can delete this project');
  }

  await Project.findByIdAndDelete(projectId);

  return { success: true, message: 'Project deleted successfully' };
};

const addMember = async (projectId, userId, memberId) => {
  if (!isValidObjectId(projectId) || !isValidObjectId(memberId)) {
    throw createError(400, 'Invalid project or member ID');
  }

  const project = await Project.findById(projectId);
  if (!project) {
    throw createError(404, 'Project not found');
  }

  if (project.owner.toString() !== userId) {
    throw createError(403, 'Only the project owner can add members');
  }

  const member = await User.findById(memberId);
  if (!member) {
    throw createError(404, 'Member not found');
  }

  if (project.owner.toString() === memberId) {
    throw createError(409, 'Owner is already part of the project');
  }

  if (project.members.some((id) => id.toString() === memberId)) {
    throw createError(409, 'Member is already part of the project');
  }

  const updated = await Project.findByIdAndUpdate(
    projectId,
    { $addToSet: { members: memberId } },
    { returnDocument: 'after', runValidators: true }
  );

  return populateProject(Project.findById(updated._id));
};

const removeMember = async (projectId, userId, memberId) => {
  if (!isValidObjectId(projectId) || !isValidObjectId(memberId)) {
    throw createError(400, 'Invalid project or member ID');
  }

  const project = await Project.findById(projectId);
  if (!project) {
    throw createError(404, 'Project not found');
  }

  if (project.owner.toString() !== userId) {
    throw createError(403, 'Only the project owner can remove members');
  }

  if (project.owner.toString() === memberId) {
    throw createError(400, 'Cannot remove the project owner');
  }

  if (!project.members.some((id) => id.toString() === memberId)) {
    throw createError(404, 'Member is not part of this project');
  }

  const updated = await Project.findByIdAndUpdate(
    projectId,
    { $pull: { members: memberId } },
    { returnDocument: 'after', runValidators: true }
  );

  return populateProject(Project.findById(updated._id));
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  addMember,
  removeMember,
};

