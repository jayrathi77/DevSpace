const projectService = require('../services/project.service');

const createProject = async (req, res) => {
  const project = await projectService.createProject(req.user.userId, req.body);

  res.status(201).json({
    success: true,
    message: 'Project created successfully',
    data: { project },
  });
};

const getProjects = async (req, res) => {
  const projects = await projectService.getProjects(req.user.userId);

  res.status(200).json({
    success: true,
    message: 'Projects retrieved successfully',
    data: { projects },
  });
};

const getProjectById = async (req, res) => {
  const project = await projectService.getProjectById(req.params.id, req.user.userId);

  res.status(200).json({
    success: true,
    message: 'Project retrieved successfully',
    data: { project },
  });
};

const updateProject = async (req, res) => {
  const project = await projectService.updateProject(req.params.id, req.user.userId, req.body);

  res.status(200).json({
    success: true,
    message: 'Project updated successfully',
    data: { project },
  });
};

const deleteProject = async (req, res) => {
  const result = await projectService.deleteProject(req.params.id, req.user.userId);

  res.status(200).json({
    success: true,
    message: result.message,
    data: { success: result.success },
  });
};

const addMember = async (req, res) => {
  const project = await projectService.addMember(req.params.id, req.user.userId, req.body.userId);

  res.status(200).json({
    success: true,
    message: 'Member added successfully',
    data: { project },
  });
};

const removeMember = async (req, res) => {
  const project = await projectService.removeMember(req.params.id, req.user.userId, req.params.userId);

  res.status(200).json({
    success: true,
    message: 'Member removed successfully',
    data: { project },
  });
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
