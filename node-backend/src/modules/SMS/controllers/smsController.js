const SMS = require('../models/SMS');

// Get all SMS
exports.getAllSMS = async (req, res, next) => {
  try {
    const sms = await SMS.find();
    res.status(200).json({
      success: true,
      count: sms.length,
      data: sms,
    });
  } catch (error) {
    next(error);
  }
};

// Create SMS
exports.createSMS = async (req, res, next) => {
  try {
    const sms = await SMS.create(req.body);
    res.status(201).json({ success: true, data: sms });
  } catch (error) {
    next(error);
  }
};

// Update SMS
exports.updateSMS = async (req, res, next) => {
  try {
    const sms = await SMS.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!sms) {
      return res.status(404).json({ success: false, message: 'SMS not found' });
    }
    res.status(200).json({ success: true, data: sms });
  } catch (error) {
    next(error);
  }
};

// Delete SMS
exports.deleteSMS = async (req, res, next) => {
  try {
    const sms = await SMS.findByIdAndDelete(req.params.id);
    if (!sms) {
      return res.status(404).json({ success: false, message: 'SMS not found' });
    }
    res.status(200).json({ success: true, message: 'SMS deleted successfully' });
  } catch (error) {
    next(error);
  }
};
