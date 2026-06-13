const mongoose = require('mongoose');

const customFieldSchema = new mongoose.Schema(
  {
    instituteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institute',
      required: true,
      index: true,
    },
    branchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Branch',
      required: true,
      index: true,
    },
    fieldName: {
      type: String,
      required: true,
    },
    fieldType: {
      type: String,
      enum: ['text', 'number', 'date', 'select', 'textarea'],
      default: 'text',
    },
    modelType: {
      type: String,
      required: true,
      // e.g., 'student', 'teacher', 'staff'
    },
    options: {
      type: String,
      default: null,
      // JSON string of options for select type
    },
    isRequired: {
      type: Boolean,
      default: false,
    },
    status: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

customFieldSchema.index({ instituteId: 1, branchId: 1, modelType: 1 });

module.exports = mongoose.model('CustomField', customFieldSchema);
