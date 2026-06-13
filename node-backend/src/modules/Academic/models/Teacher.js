const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema(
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
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
      default: null,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Teacher name is required.'],
      trim: true,
    },
    designation: {
      type: String,
      default: null,
    },
    birthday: {
      type: Date,
      default: null,
    },
    gender: {
      type: String,
      default: null,
    },
    religion: {
      type: String,
      default: null,
    },
    phone: {
      type: String,
      default: null,
    },
    blood: {
      type: String,
      default: null,
    },
    sl: {
      type: Number,
      default: null,
    },
    maritalStatus: {
      type: String,
      default: null,
    },
    fatherName: {
      type: String,
      default: null,
    },
    motherName: {
      type: String,
      default: null,
    },
    nationality: {
      type: String,
      default: null,
    },
    nationalId: {
      type: String,
      default: null,
    },
    spouseName: {
      type: String,
      default: null,
    },
    passportNo: {
      type: String,
      default: null,
    },
    tinNo: {
      type: String,
      default: null,
    },
    address: {
      type: String,
      default: null,
    },
    joiningDate: {
      type: Date,
      default: null,
    },
    permanentAddress: {
      type: String,
      default: null,
    },
    accessKey: {
      type: String,
      default: null,
    },
    attachment: {
      type: String,
      default: null,
    },
    trainingAttachment: {
      type: String,
      default: null,
    },
    isAdministrator: {
      type: String,
      default: '0',
    },
    isVisibleWebsite: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      default: '1',
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

teacherSchema.index({ instituteId: 1, branchId: 1 });

module.exports = mongoose.model('Teacher', teacherSchema);
