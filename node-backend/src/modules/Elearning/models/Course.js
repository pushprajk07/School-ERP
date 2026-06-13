const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide course title'],
    },
    description: String,
    instructorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Teacher',
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
    },
    duration: Number,
    startDate: Date,
    endDate: Date,
    enrolledStudents: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
    }],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
