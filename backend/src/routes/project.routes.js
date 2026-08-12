const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const {
  validateCreateProject,
  validateUpdateProject,
  validateMemberId,
} = require('../validators/project.validator');
const projectController = require('../controllers/project.controller');

const router = express.Router();

router.post('/', authMiddleware, validateCreateProject, projectController.createProject);
router.get('/', authMiddleware, projectController.getProjects);
router.get('/:id', authMiddleware, projectController.getProjectById);
router.put('/:id', authMiddleware, validateUpdateProject, projectController.updateProject);
router.delete('/:id', authMiddleware, projectController.deleteProject);
router.post('/:id/members', authMiddleware, validateMemberId, projectController.addMember);
router.delete('/:id/members/:userId', authMiddleware, validateMemberId, projectController.removeMember);

module.exports = router;
