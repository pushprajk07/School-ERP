const Setting = require('../models/Setting');

// Get all settings
exports.getAllSettings = async (req, res, next) => {
  try {
    const settings = await Setting.find();
    res.status(200).json({
      success: true,
      count: settings.length,
      data: settings,
    });
  } catch (error) {
    next(error);
  }
};

// Create setting
exports.createSetting = async (req, res, next) => {
  try {
    const setting = await Setting.create(req.body);
    res.status(201).json({ success: true, data: setting });
  } catch (error) {
    next(error);
  }
};

// Update setting
exports.updateSetting = async (req, res, next) => {
  try {
    const setting = await Setting.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!setting) {
      return res.status(404).json({ success: false, message: 'Setting not found' });
    }
    res.status(200).json({ success: true, data: setting });
  } catch (error) {
    next(error);
  }
};

// Delete setting
exports.deleteSetting = async (req, res, next) => {
  try {
    const setting = await Setting.findByIdAndDelete(req.params.id);
    if (!setting) {
      return res.status(404).json({ success: false, message: 'Setting not found' });
    }
    res.status(200).json({ success: true, message: 'Setting deleted successfully' });
  } catch (error) {
    next(error);
  }
};
