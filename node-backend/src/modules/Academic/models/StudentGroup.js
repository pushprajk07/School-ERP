const mongoose = require('mongoose');

const studentGroupSchema = new mongoose.Schema(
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
    groupName: {
      type: String,
      required: true,
      maxlength: 191,
    },
    status: {
      type: String,
      default: '1',
    },
  },
  {
    timestamps: true,
  }
);

studentGroupSchema.index({ instituteId: 1, branchId: 1 });

module.exports = mongoose.model('StudentGroup', studentGroupSchema);
