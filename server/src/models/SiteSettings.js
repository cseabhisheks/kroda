const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'default', unique: true },
    contact: {
      phones: { type: [String], default: ['7011331270', '9599821949'] },
      email: { type: String, default: 'info@krodainfotech.com' },
      careersEmail: { type: String, default: 'careers@krodainfotech.com' },
      grievanceEmail: { type: String, default: 'grievance@krodainfotech.com' },
      registeredOffice: {
        type: String,
        default:
          'Plot No. 133, 2nd Floor, Sector 9A, near Railway Shuraksha Apartment, Gurgaon, Haryana 122006',
      },
      adminOffice: {
        type: String,
        default: 'B6, Hartron Complex, Electronic City, Sector 18, Gurgaon, Haryana 122015',
      },
      cin: { type: String, default: 'U63114HR2024PTC125782' },
    },
    images: {
      logoUrl: { type: String, default: '/kroda-logo.png' },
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
      lifeAtKrodaImageUrl: { type: String, default: '' },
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
