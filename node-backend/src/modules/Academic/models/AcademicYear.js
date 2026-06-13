const mongoose = require('mongoose');

const academicYearSchema = new mongoose.Schema(
  {
    session: {
      type: String,
      required: [true, 'Session is required.'],
      maxlength: [20, 'Session cannot exceed 20 characters.'],
      trim: true,
    },
    year: {
      type: String,
      required: [true, 'Year is required.'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes matching PHP: session and year are individually unique
academicYearSchema.index({ session: 1 }, { unique: true });
academicYearSchema.index({ year: 1 }, { unique: true });

module.exports = mongoose.model('AcademicYear', academicYearSchema);
