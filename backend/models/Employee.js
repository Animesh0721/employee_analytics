const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Employee name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Employee email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    skills: {
      type: [String],
      validate: {
        validator: (val) => Array.isArray(val) && val.length > 0,
        message: 'Skills must include at least one item',
      },
      default: [],
    },
    performanceScore: {
      type: Number,
      required: [true, 'Performance score is required'],
      min: 0,
      max: 100,
    },
    experience: {
      type: Number,
      required: [true, 'Years of experience is required'],
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Employee', employeeSchema);
