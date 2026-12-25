const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'default', unique: true },
    contact: {
      phones: { type: [String], default: ['+91 9311450431'] },
      email: { type: String, default: 'singhabhishek.engineer@gmail.com' },
      careersEmail: { type: String, default: 'singhabhishek.engineer@gmail.com' },
      grievanceEmail: { type: String, default: 'singhabhishek.engineer@gmail.com' },
      registeredOffice: {
        type: String,
        default: 'Sector-49, Noida, Uttar Pradesh, India',
      },
      adminOffice: {
        type: String,
        default: 'Sector-49, Noida, Uttar Pradesh, India',
      },
      cin: { type: String, default: 'singhabhishek.engineer@gmail.com' },
    },
    images: {
      logoUrl: { type: String, default: '/abhi-logo.png' },
      heroBannerUrl: { type: String, default: '' },
      heroBannerUrls: { type: [String], default: [] },
      aboutHeroImageUrl: { type: String, default: '' },
      aboutImageUrl: { type: String, default: '' },
      missionHeroImageUrl: { type: String, default: '' },
      valuesHeroImageUrl: { type: String, default: '' },
      whyChooseUsHeroImageUrl: { type: String, default: '' },
      approachHeroImageUrl: { type: String, default: '' },
      leadershipHeroImageUrl: { type: String, default: '' },
      networkHeroImageUrl: { type: String, default: '' },
      servicesHeroImageUrl: { type: String, default: '' },
      industriesHeroImageUrl: { type: String, default: '' },
      lifeAtAbhiImageUrl: { type: String, default: '' },
      technologyHeroImageUrl: { type: String, default: '' },
      technologyImageUrl: { type: String, default: '' },
      divisionHeroImages: {
        type: Map,
        of: String,
        default: {},
      },
      divisionImages: {
        type: Map,
        of: String,
        default: {},
      },
      industryImages: {
        type: Map,
        of: String,
        default: {},
      },
      clientImages: {
        type: Map,
        of: String,
        default: {},
      },
      leadershipImages: {
        type: Map,
        of: String,
        default: {},
      },
      technologyImages: {
        type: Map,
        of: String,
        default: {},
      },
    },
    customContent: {
      hiddenBuiltins: {
        industries: { type: [String], default: [] },
        technologies: { type: [String], default: [] },
        clients: { type: [String], default: [] },
        leadership: { type: [String], default: [] },
      },
      leadership: {
        type: [
          {
            id: String,
            name: String,
            role: String,
            focus: String,
            imageUrl: String,
          },
        ],
        default: [],
      },
      industries: {
        type: [
          {
            id: String,
            title: String,
            summary: String,
            needs: String,
            relevantDivisions: [String],
            imageUrl: String,
          },
        ],
        default: [],
      },
      technologies: {
        type: [
          {
            id: String,
            title: String,
            description: String,
            linkLabel: String,
            linkTo: String,
            imageUrl: String,
          },
        ],
        default: [],
      },
      clients: {
        type: [
          {
            id: String,
            name: String,
            category: String,
            work: String,
            imageUrl: String,
          },
        ],
        default: [],
      },
      industryServices: {
        type: mongoose.Schema.Types.Mixed,
        default: {},
      },
    },
    theme: {
      navy: { type: String, default: '#0b2545' },
      blue: { type: String, default: '#1b75bc' },
      orange: { type: String, default: '#f7941d' },
      mist: { type: String, default: '#f2f5f9' },
      mode: { type: String, enum: ['light', 'dark', 'auto'], default: 'auto' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
