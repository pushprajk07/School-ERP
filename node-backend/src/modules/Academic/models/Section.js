const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema(
  {
    instituteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institute',
      required: [true, 'Institute ID is required.'],
      index: true,
    },
    branchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Branch',
      required: [true, 'Branch ID is required.'],
      index: true,
    },
    sectionName: {
      type: String,
      required: [true, 'Section name is required.'],
      maxlength: [191, 'Section name cannot exceed 191 characters.'],
      trim: true,
    },
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Class',
      required: [true, 'Class ID is required.'],
      index: true,
    },
    classTeacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Teacher',
      default: null,
    },
    studentGroupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StudentGroup',
      default: null,
    },
    roomNo: {
      type: String,
      default: null,
    },
    rank: {
      type: String,
      default: null,
    },
    capacity: {
      type: Number,
      default: null,
    },
    attendanceTimeConfigId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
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

sectionSchema.index({ instituteId: 1, branchId: 1, classId: 1 });
sectionSchema.index(
  { sectionName: 1, classId: 1, studentGroupId: 1, instituteId: 1, branchId: 1 },
  { unique: true }
);

module.exports = mongoose.model('Section', sectionSchema);
