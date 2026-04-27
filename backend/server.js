const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const workshopRoutes = require('./routes/workshopRoutes');
const Workshop = require('./models/Workshop');

const seedWorkshops = async () => {
  const count = await Workshop.countDocuments();
  if (count > 0) {
    return;
  }

  await Workshop.insertMany([
    {
      title: 'AI Workshop',
      description: 'Learn AI basics and machine learning concepts',
      date: new Date('2026-05-10'),
      location: 'Online',
      capacity: 30,
      sessions: [
        { title: 'AI Foundations', speaker: 'Workshop Team', time: '10:00 AM' }
      ]
    },
    {
      title: 'Cyber Security',
      description: 'Learn ethical hacking and security fundamentals',
      date: new Date('2026-05-12'),
      location: 'Online',
      capacity: 25,
      sessions: [
        { title: 'Security Basics', speaker: 'Workshop Team', time: '11:00 AM' }
      ]
    },
    {
      title: 'Web Development',
      description: 'Build full-stack MERN applications',
      date: new Date('2026-05-14'),
      location: 'Online',
      capacity: 35,
      sessions: [
        { title: 'MERN Stack Build', speaker: 'Workshop Team', time: '2:00 PM' }
      ]
    },
    {
      title: 'Data Science',
      description: 'Learn data analysis and visualization',
      date: new Date('2026-05-16'),
      location: 'Online',
      capacity: 30,
      sessions: [
        { title: 'Data Analysis', speaker: 'Workshop Team', time: '10:00 AM' }
      ]
    },
    {
      title: 'Cloud Computing',
      description: 'Learn AWS and Azure cloud platforms',
      date: new Date('2026-05-18'),
      location: 'Online',
      capacity: 30,
      sessions: [
        { title: 'Cloud Deployment', speaker: 'Workshop Team', time: '1:00 PM' }
      ]
    },
    {
      title: 'Mobile App Development',
      description: 'Build Android apps using React Native',
      date: new Date('2026-05-20'),
      location: 'Online',
      capacity: 25,
      sessions: [
        { title: 'React Native Basics', speaker: 'Workshop Team', time: '3:00 PM' }
      ]
    }
  ]);
};

const connectDatabase = async () => {
  if (!process.env.MONGO_URI) {
    console.log('MongoDB URI not set; using in-memory fallback data');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    await seedWorkshops();
  } catch (err) {
    console.log('MongoDB error:', err.message);
    console.log('Using in-memory fallback data');
  }
};

app.use('/api/auth', authRoutes);
app.use('/api/workshops', workshopRoutes);

app.get('/', (req, res) => {
  res.send('Server is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
connectDatabase();
