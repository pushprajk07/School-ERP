const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    certificateType: {
      type: String,
      enum: ['Completion', 'Achievement', 'Merit', 'Participation'],
    },
    title: String,
    issueDate: Date,
    expiryDate: Date,
    certificateCode: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Certificate', certificateSchema);
