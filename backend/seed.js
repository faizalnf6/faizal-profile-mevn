const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Profile = require('./models/Profile');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/faizal_profile';

const seedProfile = {
  personalInfo: {
    fullName: 'Faizal Nurul Firdaus',
    title: 'Founder, Grob and Deal Lab',
    location: 'Jombang, East Java',
    motto: 'Become adaptive and rightfulness. Fight glitched, then restructured for rebuild.',
    device: 'Samsung Galaxy A7 2018'
  },
  roles: [
    'Programmer',
    'Code Reviewer',
    'Power Construct Architect',
    'Repair Shop Assistant',
    'Daily Mission Laborer',
    'Entrepreneur',
    'Wisdom Keeper',
    'Education Searcher'
  ],
  techStack: {
    primary: ['MEVN', 'JavaScript', 'Kotlin', 'Java', 'Python', 'Ruby on Rails'],
    tools: ['Eclipse', 'GitHub'],
    projects: [
      {
        name: 'GD-Tactical',
        description: 'Chess engine focused on tactical depth and adaptive play.',
        url: 'https://github.com/faizalnf6'
      },
      {
        name: 'SolsticePulse',
        description: 'AI decoder project exploring signal and pattern recognition.',
        url: 'https://github.com/faizalnf6'
      }
    ]
  },
  businessVentures: [
    {
      name: 'Grob and Deal Lab',
      description: 'Local-first lab combining technical repair, vehicle support, and digital solutions.',
      focusAreas: [
        'Electrical Repairing',
        'Vehicle Industry Support',
        'Hardware Diagnostics',
        'Adaptive Software Solutions'
      ]
    }
  ],
  socialLinks: {
    github: '@faizalnf6',
    instagram: '@izaly78mo',
    youtube: '@faizalnurulfirdaus',
    chess: {
      platform: 'Chess.com',
      username: 'ZLockAtDrawArmy',
      previousAccounts: ['FinnStrom3693', 'KindAeroCreese']
    }
  },
  community: [
    { name: 'Local Tech Repair Network', role: 'Active Member' },
    { name: 'Chess Community', role: 'Player & Analyst' }
  ],
  spiritualCore: {
    principle: 'Seek truth, practice rightfulness, remain adaptive under pressure.',
    priority: 'Inner integrity and continuous rebuilding of self and systems.'
  }
};

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await Profile.deleteMany({});
    console.log('Cleared existing profiles');

    const profile = await Profile.create(seedProfile);
    console.log('Profile seeded successfully:', profile.personalInfo.fullName);

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
