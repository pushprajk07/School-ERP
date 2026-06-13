const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema(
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
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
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
    address: {
      type: String,
      default: null,
    },
    joiningDate: {
      type: Date,
      default: null,
    },
    accessKey: {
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

staffSchema.index({ instituteId: 1, branchId: 1 });

module.exports = mongoose.model('Staff', staffSchema);
