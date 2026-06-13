const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema(
  {
    routeName: {
      type: String,
      required: [true, 'Please provide route name'],
    },
    routeNumber: String,
    driverName: String,
    driverPhone: String,
    vehicleNumber: String,
    capacity: Number,
    startPoint: String,
    endPoint: String,
    stops: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Route', routeSchema);
