const mongoose = require('mongoose');

const onboardingRequestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
    },
    phone: String,
    institute: String,
    message: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('OnboardingRequest', onboardingRequestSchema);
