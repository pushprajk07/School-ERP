const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema(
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
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Class',
      required: [true, 'Class ID is required.'],
      index: true,
    },
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StudentGroup',
      default: null,
    },
    subjectName: {
      type: String,
      required: [true, 'Subject name is required.'],
      maxlength: [191, 'Subject name cannot exceed 191 characters.'],
      trim: true,
    },
    subjectCode: {
      type: String,
      required: [true, 'Subject code is required.'],
      maxlength: [191, 'Subject code cannot exceed 191 characters.'],
      trim: true,
    },
    subjectShortForm: {
      type: String,
      default: null,
      maxlength: 191,
    },
    subjectType: {
      type: String,
      enum: ['Compulsory', 'All', 'GROUP BASED', 'CHOOSABLE', null],
      default: null,
    },
    subjectTypeForm: {
      type: String,
      default: null,
    },
    slNo: {
      type: Number,
      default: null,
    },
    objective: {
      type: Number,
      default: null,
    },
    written: {
      type: Number,
      default: null,
    },
    practical: {
      type: Number,
      default: null,
    },
    fullMark: {
      type: Number,
      default: null,
    },
    passMark: {
      type: Number,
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

subjectSchema.index({ instituteId: 1, branchId: 1 });
subjectSchema.index({ classId: 1, groupId: 1 });

/**
 * Static method: Get common subjects for a class (Compulsory or All, no group).
 * Matches PHP: Subject::getCommonSubjects()
 */
subjectSchema.statics.getCommonSubjects = function (classId) {
  return this.find({
    classId,
    groupId: null,
    deletedAt: null,
    $or: [{ subjectType: 'Compulsory' }, { subjectType: 'All' }],
  }).sort({ slNo: 1 });
};

/**
 * Static method: Get group-wise subjects for a class.
 * Matches PHP: Subject::getGroupWiseSubjects()
 */
subjectSchema.statics.getGroupWiseSubjects = function (classId, groupId) {
  return this.find({
    classId,
    groupId,
    deletedAt: null,
    $or: [{ subjectType: 'GROUP BASED' }, { subjectType: 'All' }],
  }).sort({ slNo: 1 });
};

/**
 * Static method: Get compulsory subjects (common + group-wise).
 * Matches PHP: Subject::getCompulsorySubjects()
 */
subjectSchema.statics.getCompulsorySubjects = async function (classId, groupId) {
  const [common, groupWise] = await Promise.all([
    this.getCommonSubjects(classId),
    this.getGroupWiseSubjects(classId, groupId),
  ]);
  return [...common, ...groupWise];
};

/**
 * Static method: Get elective/optional subjects.
 * Matches PHP: Subject::getElectiveOrOptionalSubjects()
 */
subjectSchema.statics.getElectiveOrOptionalSubjects = function (classId, groupId) {
  return this.find({
    classId,
    groupId,
    subjectType: 'CHOOSABLE',
    deletedAt: null,
  }).sort({ slNo: 1 });
};

module.exports = mongoose.model('Subject', subjectSchema);
