const mongoose = require('mongoose');

const frontendItemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, 'Please provide a frontend item type'],
      enum: [
        'banner',
        'about-us',
        'why-choose-us',
        'ready-to-join-us',
        'teachers',
        'events',
        'notices',
        'faq',
        'terms-conditions',
        'privacy-policy',
        'cookie-policy',
        'testimonials',
        'mobile-app-section',
        'settings',
        'theme',
        'default-theme',
        'gallery-image',
        'institute-image-saas-settings',
        'institute-image-settings',
      ],
      trim: true,
    },
    title: String,
    subtitle: String,
    content: String,
    image: String,
    link: String,
    metadata: mongoose.Schema.Types.Mixed,
    isPublished: {
      type: Boolean,
      default: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FrontendItem', frontendItemSchema);
