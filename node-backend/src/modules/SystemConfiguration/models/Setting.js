const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
    },
    value: String,
    description: String,
    settingType: {
      type: String,
      enum: ['String', 'Number', 'Boolean', 'JSON'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Setting', settingSchema);
