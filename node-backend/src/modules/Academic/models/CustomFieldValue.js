const mongoose = require('mongoose');

const customFieldValueSchema = new mongoose.Schema(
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
    modelType: {
      type: String,
      required: true,
      // e.g., 'student'
    },
    modelId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      // References the student / teacher / staff id
    },
    customFieldId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CustomField',
      required: true,
    },
    value: {
      type: String,
      default: null,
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

customFieldValueSchema.index({ modelType: 1, modelId: 1 });
customFieldValueSchema.index({ instituteId: 1, branchId: 1, modelType: 1, modelId: 1, customFieldId: 1 }, { unique: true });

module.exports = mongoose.model('CustomFieldValue', customFieldValueSchema);
