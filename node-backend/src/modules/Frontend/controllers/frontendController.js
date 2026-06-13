const FrontendItem = require('../models/FrontendItem');
const ContactMessage = require('../models/ContactMessage');
const OnboardingRequest = require('../models/OnboardingRequest');

const getItemsByType = (type) => async (req, res, next) => {
  try {
    const items = await FrontendItem.find({ type, isPublished: true }).sort('sortOrder');
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

exports.banners = getItemsByType('banner');
exports.aboutUs = getItemsByType('about-us');
exports.whyChooseUs = getItemsByType('why-choose-us');
exports.readyToJoinUs = getItemsByType('ready-to-join-us');
exports.teachers = getItemsByType('teachers');
exports.events = getItemsByType('events');
exports.notices = getItemsByType('notices');
exports.faq = getItemsByType('faq');
exports.termConditions = getItemsByType('terms-conditions');
exports.privacyPolicy = getItemsByType('privacy-policy');
exports.cookiePolicy = getItemsByType('cookie-policy');
exports.testimonials = getItemsByType('testimonials');
exports.mobileAppSections = getItemsByType('mobile-app-section');
exports.settings = getItemsByType('settings');
exports.themes = getItemsByType('theme');
exports.defaultTheme = getItemsByType('default-theme');
exports.galleryImages = getItemsByType('gallery-image');
exports.instituteImageSAASSetting = getItemsByType('institute-image-saas-settings');
exports.instituteImageSetting = getItemsByType('institute-image-settings');

exports.getItem = async (req, res, next) => {
  try {
    const item = await FrontendItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Frontend item not found' });
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

exports.createItem = async (req, res, next) => {
  try {
    const item = await FrontendItem.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

exports.updateItem = async (req, res, next) => {
  try {
    const item = await FrontendItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ success: false, message: 'Frontend item not found' });
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

exports.deleteItem = async (req, res, next) => {
  try {
    const item = await FrontendItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Frontend item not found' });
    }
    res.status(200).json({ success: true, message: 'Frontend item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

exports.contactUs = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email and message are required' });
    }

    const contact = await ContactMessage.create(req.body);
    res.status(201).json({ success: true, message: 'Contact message submitted successfully', data: contact });
  } catch (error) {
    next(error);
  }
};

exports.onboarding = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Name and email are required for onboarding' });
    }

    const request = await OnboardingRequest.create(req.body);
    res.status(201).json({ success: true, message: 'Onboarding request submitted successfully', data: request });
  } catch (error) {
    next(error);
  }
};
