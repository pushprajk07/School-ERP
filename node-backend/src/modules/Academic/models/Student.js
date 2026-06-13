const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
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
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ParentModel',
      default: null,
    },
    firstName: {
      type: String,
      required: [true, 'First name is required.'],
      maxlength: 50,
      trim: true,
    },
    lastName: {
      type: String,
      default: null,
      maxlength: 50,
    },
    phone: {
      type: String,
      default: null,
    },
    registrationNo: {
      type: String,
      default: null,
    },
    rollNo: {
      type: Number,
      default: null,
    },
    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StudentGroup',
      default: null,
    },
    fatherName: {
      type: String,
      default: null,
      maxlength: 50,
    },
    motherName: {
      type: String,
      default: null,
      maxlength: 50,
    },
    birthday: {
      type: Date,
      default: null,
    },
    gender: {
      type: String,
      default: null,
    },
    bloodGroup: {
      type: String,
      default: null,
    },
    religion: {
      type: String,
      default: null,
    },
    address: {
      type: String,
      default: null,
    },
    studentCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StudentCategory',
      default: null,
    },
    status: {
      type: String,
      default: '1',
    },
    informationSentToName: {
      type: String,
      default: null,
    },
    informationSentToRelation: {
      type: String,
      default: null,
    },
    informationSentToPhone: {
      type: String,
      default: null,
    },
    informationSentToAddress: {
      type: String,
      default: null,
    },
    state: {
      type: String,
      default: null,
    },
    country: {
      type: String,
      default: null,
    },
    accessKey: {
      type: String,
      default: null,
    },
    activities: {
      type: String,
      default: null,
    },
    remarks: {
      type: String,
      default: null,
    },
    nationality: {
      type: String,
      default: null,
    },
    birthCertificateNo: {
      type: String,
      default: null,
    },
    nidNo: {
      type: String,
      default: null,
    },
    ethnic: {
      type: String,
      default: null,
    },
    dateOfAdmission: {
      type: Date,
      default: null,
    },
    applicationNumber: {
      type: String,
      default: null,
    },
    admissionPlace: {
      type: String,
      default: null,
    },
    tcDate: {
      type: Date,
      default: null,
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

studentSchema.index({ instituteId: 1, branchId: 1 });
studentSchema.index({ registrationNo: 1, instituteId: 1 });

module.exports = mongoose.model('Student', studentSchema);
