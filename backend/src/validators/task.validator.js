const OBJECT_ID_REGEX = /^[a-fA-F0-9]{24}$/;
const TASK_STATUSES = ['backlog', 'todo', 'in_progress', 'code_review', 'done'];
const PRIORITIES = ['low', 'medium', 'high'];

const sendValidationError = (res, errors) => {
  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors,
  });
};

const validateTitleField = (value, errors, required) => {
  if (value === undefined || value === null) {
    if (required) {
      errors.push('Title is required');
    }
    return undefined;
  }

  if (typeof value !== 'string' || value.trim().length === 0) {
    errors.push('Title must be a string and cannot be empty');
    return undefined;
  }

  const trimmed = value.trim();
  if (trimmed.length < 2) {
    errors.push('Title must be at least 2 characters');
  }
  if (trimmed.length > 150) {
    errors.push('Title must be at most 150 characters');
  }
  return trimmed.length >= 2 && trimmed.length <= 150 ? trimmed : undefined;
};

const validateDescriptionField = (value, errors) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string') {
    errors.push('Description must be a string');
    return undefined;
  }
  return value.trim();
};

const validateObjectIdField = (value, errors, fieldName, required) => {
  if (value === undefined || value === null) {
    if (required) {
      errors.push(`${fieldName} is required`);
    }
    return undefined;
  }
  if (typeof value !== 'string' || !OBJECT_ID_REGEX.test(value)) {
    errors.push(`${fieldName} must be a valid MongoDB ObjectId`);
    return undefined;
  }
  return value;
};

const validateStatusField = (value, errors, required) => {
  if (value === undefined || value === null) {
    if (required) {
      errors.push('Status is required');
    }
    return undefined;
  }
  if (typeof value !== 'string' || !TASK_STATUSES.includes(value)) {
    errors.push('Status must be one of: backlog, todo, in_progress, code_review, done');
    return undefined;
  }
  return value;
};

const validatePriorityField = (value, errors) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string' || !PRIORITIES.includes(value)) {
    errors.push('Priority must be one of: low, medium, high');
    return undefined;
  }
  return value;
};

const validateDueDateField = (value, errors) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string' && !(value instanceof Date)) {
    errors.push('Due date must be a valid date');
    return undefined;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    errors.push('Due date must be a valid date');
    return undefined;
  }
  return date;
};

const validateCreateTask = (req, res, next) => {
  const { title, description, project, assignedTo, status, priority, dueDate } = req.body || {};
  const errors = [];
  const normalized = {};

  const titleValue = validateTitleField(title, errors, true);
  if (titleValue !== undefined) normalized.title = titleValue;
  const descriptionValue = validateDescriptionField(description, errors);
  if (descriptionValue !== undefined) normalized.description = descriptionValue;
  const projectValue = validateObjectIdField(project, errors, 'Project', true);
  if (projectValue !== undefined) normalized.project = projectValue;
  const assignedToValue = validateObjectIdField(assignedTo, errors, 'assignedTo', false);
  if (assignedToValue !== undefined) normalized.assignedTo = assignedToValue;
  const statusValue = validateStatusField(status, errors, false);
  if (statusValue !== undefined) normalized.status = statusValue;
  const priorityValue = validatePriorityField(priority, errors);
  if (priorityValue !== undefined) normalized.priority = priorityValue;
  const dueDateValue = validateDueDateField(dueDate, errors);
  if (dueDateValue !== undefined) normalized.dueDate = dueDateValue;

  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  req.body = { ...req.body, ...normalized };
  return next();
};

const validateUpdateTask = (req, res, next) => {
  const { title, description, project, createdBy, assignedTo, status, priority, dueDate } = req.body || {};
  const errors = [];
  const normalized = {};

  if (project !== undefined) {
    errors.push('Project cannot be changed');
  }
  if (createdBy !== undefined) {
    errors.push('createdBy cannot be changed');
  }

  const titleValue = validateTitleField(title, errors, false);
  if (titleValue !== undefined) normalized.title = titleValue;
  const descriptionValue = validateDescriptionField(description, errors);
  if (descriptionValue !== undefined) normalized.description = descriptionValue;
  const assignedToValue = validateObjectIdField(assignedTo, errors, 'assignedTo', false);
  if (assignedToValue !== undefined) normalized.assignedTo = assignedToValue;
  const statusValue = validateStatusField(status, errors, false);
  if (statusValue !== undefined) normalized.status = statusValue;
  const priorityValue = validatePriorityField(priority, errors);
  if (priorityValue !== undefined) normalized.priority = priorityValue;
  const dueDateValue = validateDueDateField(dueDate, errors);
  if (dueDateValue !== undefined) normalized.dueDate = dueDateValue;

  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  req.body = { ...req.body, ...normalized };
  return next();
};

const validateTaskStatus = (req, res, next) => {
  const { status } = req.body || {};
  const errors = [];

  const statusValue = validateStatusField(status, errors, true);
  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  req.body = { ...req.body, status: statusValue };
  return next();
};

const validateComment = (req, res, next) => {
  const { text } = req.body || {};
  const errors = [];

  if (typeof text !== 'string' || text.trim().length === 0) {
    errors.push('Comment text is required and cannot be empty');
  }

  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  req.body = { ...req.body, text: text.trim() };
  return next();
};

const validateCommentId = (req, res, next) => {
  const { commentId } = req.params;
  const errors = [];

  if (typeof commentId !== 'string' || !OBJECT_ID_REGEX.test(commentId)) {
    errors.push('commentId must be a valid MongoDB ObjectId');
  }

  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  return next();
};

module.exports = {
  validateCreateTask,
  validateUpdateTask,
  validateTaskStatus,
  validateComment,
  validateCommentId,
};
