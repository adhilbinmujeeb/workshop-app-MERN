const { randomUUID } = require('crypto');

const makeWorkshop = (data) => ({
  _id: randomUUID(),
  registeredUsers: [],
  sessions: [],
  ...data,
});

const users = [];

const workshops = [
  makeWorkshop({
    title: 'AI Workshop',
    description: 'Learn AI basics and machine learning concepts',
    date: '2026-05-10T00:00:00.000Z',
    location: 'Online',
    capacity: 30,
    sessions: [
      { title: 'AI Foundations', speaker: 'Workshop Team', time: '10:00 AM' }
    ]
  }),
  makeWorkshop({
    title: 'Cyber Security',
    description: 'Learn ethical hacking and security fundamentals',
    date: '2026-05-12T00:00:00.000Z',
    location: 'Online',
    capacity: 25,
    sessions: [
      { title: 'Security Basics', speaker: 'Workshop Team', time: '11:00 AM' }
    ]
  }),
  makeWorkshop({
    title: 'Web Development',
    description: 'Build full-stack MERN applications',
    date: '2026-05-14T00:00:00.000Z',
    location: 'Online',
    capacity: 35,
    sessions: [
      { title: 'MERN Stack Build', speaker: 'Workshop Team', time: '2:00 PM' }
    ]
  }),
  makeWorkshop({
    title: 'Data Science',
    description: 'Learn data analysis and visualization',
    date: '2026-05-16T00:00:00.000Z',
    location: 'Online',
    capacity: 30,
    sessions: [
      { title: 'Data Analysis', speaker: 'Workshop Team', time: '10:00 AM' }
    ]
  }),
  makeWorkshop({
    title: 'Cloud Computing',
    description: 'Learn AWS and Azure cloud platforms',
    date: '2026-05-18T00:00:00.000Z',
    location: 'Online',
    capacity: 30,
    sessions: [
      { title: 'Cloud Deployment', speaker: 'Workshop Team', time: '1:00 PM' }
    ]
  }),
  makeWorkshop({
    title: 'Mobile App Development',
    description: 'Build Android apps using React Native',
    date: '2026-05-20T00:00:00.000Z',
    location: 'Online',
    capacity: 25,
    sessions: [
      { title: 'React Native Basics', speaker: 'Workshop Team', time: '3:00 PM' }
    ]
  })
];

module.exports = {
  users,
  workshops,
  makeWorkshop,
};
