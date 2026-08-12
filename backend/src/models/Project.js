const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
      minlength: [2, 'Project name must be at least 2 characters'],
      maxlength: [100, 'Project name must be at most 100 characters'],
    },
    description: {
      type: String,
      trim: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Project owner is required'],
    },
    members: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
      ],
      default: [],
      validate: {
        validator: (members) =>
          new Set(members.map((id) => id.toString())).size === members.length,
        message: 'Project members must be unique',
      },
    },
    status: {
      type: String,
      enum: {
        values: ['planning', 'active', 'completed'],
        message: 'Status must be one of: planning, active, completed',
      },
      default: 'planning',
    },
    progress: {
      type: Number,
      min: [0, 'Progress cannot be below 0'],
      max: [100, 'Progress cannot exceed 100'],
      default: 0,
    },
    technologies: {
      type: [String],
      default: [],
      set: (values) => values.map((value) => value.trim()),
    },
    deadline: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ owner: 1 });
projectSchema.index({ members: 1 });

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;
