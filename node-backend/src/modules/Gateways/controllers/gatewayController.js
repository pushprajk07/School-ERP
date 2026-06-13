const Gateway = require('../models/Gateway');

// Get all gateways
exports.getAllGateways = async (req, res, next) => {
  try {
    const gateways = await Gateway.find();
    res.status(200).json({
      success: true,
      count: gateways.length,
      data: gateways,
    });
  } catch (error) {
    next(error);
  }
};

// Create gateway
exports.createGateway = async (req, res, next) => {
  try {
    const gateway = await Gateway.create(req.body);
    res.status(201).json({ success: true, data: gateway });
  } catch (error) {
    next(error);
  }
};

// Update gateway
exports.updateGateway = async (req, res, next) => {
  try {
    const gateway = await Gateway.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!gateway) {
      return res.status(404).json({ success: false, message: 'Gateway not found' });
    }
    res.status(200).json({ success: true, data: gateway });
  } catch (error) {
    next(error);
  }
};

// Delete gateway
exports.deleteGateway = async (req, res, next) => {
  try {
    const gateway = await Gateway.findByIdAndDelete(req.params.id);
    if (!gateway) {
      return res.status(404).json({ success: false, message: 'Gateway not found' });
    }
    res.status(200).json({ success: true, message: 'Gateway deleted successfully' });
  } catch (error) {
    next(error);
  }
};
