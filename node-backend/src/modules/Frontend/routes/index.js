const express = require('express');
const router = express.Router();
const { protect } = require('../../../middleware/auth');
const articleController = require('../controllers/articleController');
const frontendController = require('../controllers/frontendController');

const setType = (type) => (req, res, next) => {
  req.body.type = type;
  next();
};

// Public frontend routes
router.get('/banners', frontendController.banners);
router.get('/about-us', frontendController.aboutUs);
router.get('/why-choose-us', frontendController.whyChooseUs);
router.get('/ready-to-join-us', frontendController.readyToJoinUs);
router.get('/teachers', frontendController.teachers);
router.get('/events', frontendController.events);
router.get('/notices', frontendController.notices);
router.get('/faq', frontendController.faq);
router.get('/terms-conditions', frontendController.termConditions);
router.get('/privacy-policy', frontendController.privacyPolicy);
router.get('/cookie-policy', frontendController.cookiePolicy);
router.get('/testimonials', frontendController.testimonials);
router.get('/mobile-app-sections', frontendController.mobileAppSections);
router.get('/settings', frontendController.settings);
router.post('/contact-us', frontendController.contactUs);
router.post('/onboarding', frontendController.onboarding);
router.get('/themes', frontendController.themes);
router.get('/default-theme', frontendController.defaultTheme);
router.get('/gallery-images', frontendController.galleryImages);
router.get('/institute-image-saas-settings', frontendController.instituteImageSAASSetting);
router.get('/institute-image-settings', frontendController.instituteImageSetting);

// Admin frontend resource routes
router.get('/banners/:id', protect, frontendController.getItem);
router.post('/banners', protect, setType('banner'), frontendController.createItem);
router.put('/banners/:id', protect, setType('banner'), frontendController.updateItem);
router.delete('/banners/:id', protect, frontendController.deleteItem);

router.get('/about-us/:id', protect, frontendController.getItem);
router.post('/about-us', protect, setType('about-us'), frontendController.createItem);
router.put('/about-us/:id', protect, setType('about-us'), frontendController.updateItem);
router.delete('/about-us/:id', protect, frontendController.deleteItem);

router.get('/why-choose-us/:id', protect, frontendController.getItem);
router.post('/why-choose-us', protect, setType('why-choose-us'), frontendController.createItem);
router.put('/why-choose-us/:id', protect, setType('why-choose-us'), frontendController.updateItem);
router.delete('/why-choose-us/:id', protect, frontendController.deleteItem);

router.get('/ready-to-join-us/:id', protect, frontendController.getItem);
router.post('/ready-to-join-us', protect, setType('ready-to-join-us'), frontendController.createItem);
router.put('/ready-to-join-us/:id', protect, setType('ready-to-join-us'), frontendController.updateItem);
router.delete('/ready-to-join-us/:id', protect, frontendController.deleteItem);

router.get('/teachers/:id', protect, frontendController.getItem);
router.post('/teachers', protect, setType('teachers'), frontendController.createItem);
router.put('/teachers/:id', protect, setType('teachers'), frontendController.updateItem);
router.delete('/teachers/:id', protect, frontendController.deleteItem);

router.get('/events/:id', protect, frontendController.getItem);
router.post('/events', protect, setType('events'), frontendController.createItem);
router.put('/events/:id', protect, setType('events'), frontendController.updateItem);
router.delete('/events/:id', protect, frontendController.deleteItem);

router.get('/notices/:id', protect, frontendController.getItem);
router.post('/notices', protect, setType('notices'), frontendController.createItem);
router.put('/notices/:id', protect, setType('notices'), frontendController.updateItem);
router.delete('/notices/:id', protect, frontendController.deleteItem);

router.get('/faq/:id', protect, frontendController.getItem);
router.post('/faq', protect, setType('faq'), frontendController.createItem);
router.put('/faq/:id', protect, setType('faq'), frontendController.updateItem);
router.delete('/faq/:id', protect, frontendController.deleteItem);

router.get('/testimonials/:id', protect, frontendController.getItem);
router.post('/testimonials', protect, setType('testimonials'), frontendController.createItem);
router.put('/testimonials/:id', protect, setType('testimonials'), frontendController.updateItem);
router.delete('/testimonials/:id', protect, frontendController.deleteItem);

router.get('/mobile-app-sections/:id', protect, frontendController.getItem);
router.post('/mobile-app-sections', protect, setType('mobile-app-section'), frontendController.createItem);
router.put('/mobile-app-sections/:id', protect, setType('mobile-app-section'), frontendController.updateItem);
router.delete('/mobile-app-sections/:id', protect, frontendController.deleteItem);

router.get('/themes/:id', protect, frontendController.getItem);
router.post('/themes', protect, setType('theme'), frontendController.createItem);
router.put('/themes/:id', protect, setType('theme'), frontendController.updateItem);
router.delete('/themes/:id', protect, frontendController.deleteItem);

router.get('/default-theme/:id', protect, frontendController.getItem);
router.post('/default-theme', protect, setType('default-theme'), frontendController.createItem);
router.put('/default-theme/:id', protect, setType('default-theme'), frontendController.updateItem);
router.delete('/default-theme/:id', protect, frontendController.deleteItem);

router.get('/gallery-images/:id', protect, frontendController.getItem);
router.post('/gallery-images', protect, setType('gallery-image'), frontendController.createItem);
router.put('/gallery-images/:id', protect, setType('gallery-image'), frontendController.updateItem);
router.delete('/gallery-images/:id', protect, frontendController.deleteItem);

router.get('/institute-image-saas-settings/:id', protect, frontendController.getItem);
router.post('/institute-image-saas-settings', protect, setType('institute-image-saas-settings'), frontendController.createItem);
router.put('/institute-image-saas-settings/:id', protect, setType('institute-image-saas-settings'), frontendController.updateItem);
router.delete('/institute-image-saas-settings/:id', protect, frontendController.deleteItem);

router.get('/institute-image-settings/:id', protect, frontendController.getItem);
router.post('/institute-image-settings', protect, setType('institute-image-settings'), frontendController.createItem);
router.put('/institute-image-settings/:id', protect, setType('institute-image-settings'), frontendController.updateItem);
router.delete('/institute-image-settings/:id', protect, frontendController.deleteItem);

// Article routes
router.get('/articles', articleController.getAllArticles);
router.post('/articles', protect, articleController.createArticle);
router.put('/articles/:id', protect, articleController.updateArticle);
router.delete('/articles/:id', protect, articleController.deleteArticle);

module.exports = router;
