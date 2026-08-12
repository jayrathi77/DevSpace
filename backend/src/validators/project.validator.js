const OBJECT_ID_REGEX = /^[a-fA-F0-9]{24}$/;
const STATUSES = ['planning', 'active', 'completed'];

const validateNameField = (value, errors, required) => {
  if (value === undefined || value === null) {
    if (required) {
      errors.push('Name is required');
    }
    return undefined;
  }

  if (typeof value !== 'string' || value.trim().length === 0) {
    errors.push('Name must be a string and cannot be empty');
    return undefined;
  }

  const trimmed = value.trim();
  if (trimmed.length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  if (trimmed.length > 100) {
    errors.push('Name must be at most 100 characters');
  }
  return trimmed.length >= 2 && trimmed.length <= 100 ? trimmed : undefined;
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

const validateMembersField = (value, errors) => {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (!Array.isArray(value)) {
    errors.push('Members must be an array');
    return undefined;
  }

  const seen = new Set();
  const normalized = [];
  for (const member of value) {
    if (typeof member !== 'string' || !OBJECT_ID_REGEX.test(member)) {
      errors.push('Each member must be a valid MongoDB ObjectId');
    } else if (seen.has(member)) {
      errors.push('Members must be unique');
    } else {
      seen.add(member);
      normalized.push(member);
    }
  }
  return normalized.length === value.length ? normalized : undefined;
};

const validateStatusField = (value, errors) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string' || !STATUSES.includes(value)) {
    errors.push('Status must be one of: planning, active, completed');
    return undefined;
  }
  return value;
};

const validateProgressField = (value, errors) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'number' || Number.isNaN(value)) {
    errors.push('Progress must be a number');
    return undefined;
  }
  if (value < 0) {
    errors.push('Progress must be at least 0');
    return undefined;
  }
  if (value > 100) {
    errors.push('Progress must be at most 100');
    return undefined;
  }
  return value;
};

const validateTechnologiesField = (value, errors) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (!Array.isArray(value)) {
    errors.push('Technologies must be an array');
    return undefined;
  }

  const trimmed = [];
  for (const technology of value) {
    if (typeof technology !== 'string') {
      errors.push('Each technology must be a string');
    } else {
      trimmed.push(technology.trim());
    }
  }
  return trimmed.length === value.length ? trimmed : undefined;
};

const validateDeadlineField = (value, errors) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string' && !(value instanceof Date)) {
    errors.push('Deadline must be a valid date');
    return undefined;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    errors.push('Deadline must be a valid date');
    return undefined;
  }
  return date;
};

const sendValidationError = (res, errors) => {
  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors,
  });
};

const validateCreateProject = (req, res, next) => {
  const { name, description, members, status, progress, technologies, deadline } = req.body || {};
  const errors = [];
  const normalized = {};

  const nameValue = validateNameField(name, errors, true);
  if (nameValue !== undefined) normalized.name = nameValue;
  const descriptionValue = validateDescriptionField(description, errors);
  if (descriptionValue !== undefined) normalized.description = descriptionValue;
  const membersValue = validateMembersField(members, errors);
  if (membersValue !== undefined) normalized.members = membersValue;
  const statusValue = validateStatusField(status, errors);
  if (statusValue !== undefined) normalized.status = statusValue;
  const progressValue = validateProgressField(progress, errors);
  if (progressValue !== undefined) normalized.progress = progressValue;
  const technologiesValue = validateTechnologiesField(technologies, errors);
  if (technologiesValue !== undefined) normalized.technologies = technologiesValue;
  const deadlineValue = validateDeadlineField(deadline, errors);
  if (deadlineValue !== undefined) normalized.deadline = deadlineValue;

  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  req.body = { ...req.body, ...normalized };
  return next();
};

const validateUpdateProject = (req, res, next) => {
  const { name, description, members, status, progress, technologies, deadline } = req.body || {};
  const errors = [];
  const normalized = {};

  const nameValue = validateNameField(name, errors, false);
  if (nameValue !== undefined) normalized.name = nameValue;
  const descriptionValue = validateDescriptionField(description, errors);
  if (descriptionValue !== undefined) normalized.description = descriptionValue;
  const membersValue = validateMembersField(members, errors);
  if (membersValue !== undefined) normalized.members = membersValue;
  const statusValue = validateStatusField(status, errors);
  if (statusValue !== undefined) normalized.status = statusValue;
  const progressValue = validateProgressField(progress, errors);
  if (progressValue !== undefined) normalized.progress = progressValue;
  const technologiesValue = validateTechnologiesField(technologies, errors);
  if (technologiesValue !== undefined) normalized.technologies = technologiesValue;
  const deadlineValue = validateDeadlineField(deadline, errors);
  if (deadlineValue !== undefined) normalized.deadline = deadlineValue;

  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  req.body = { ...req.body, ...normalized };
  return next();
};

const validateMemberId = (req, res, next) => {
  const userId = (req.body && req.body.userId) || (req.params && req.params.userId);
  const errors = [];

  if (typeof userId !== 'string' || !OBJECT_ID_REGEX.test(userId)) {
    errors.push('A valid member userId is required');
  }

  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  return next();
};

module.exports = {
  validateCreateProject,
  validateUpdateProject,
  validateMemberId,
};
