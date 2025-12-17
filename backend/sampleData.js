const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Job = require('./models/Job');
require('dotenv').config();

const sampleUsers = [
  {
    name: 'John Recruiter',
    email: 'recruiter@test.com',
    password: 'password123',
    role: 'recruiter',
    phone: '1234567890',
    company: 'Tech Corp'
  },
  {
    name: 'Jane Seeker',
    email: 'jobseeker@test.com',
    password: 'password123',
    role: 'jobseeker',
    phone: '0987654321'
  }
];

const sampleJobs = [
  {
    title: 'Frontend Developer',
    description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces using React.js and modern web technologies.',
    company: 'Tech Corp',
    location: 'New York, NY',
    salary: '$60,000 - $80,000',
    jobType: 'full-time',
    requirements: ['React.js experience', 'JavaScript proficiency', 'HTML/CSS skills']
  },
  {
    title: 'Backend Developer',
    description: 'Join our backend team to build scalable APIs and server-side applications using Node.js and MongoDB.',
    company: 'Tech Corp',
    location: 'San Francisco, CA',
    salary: '$70,000 - $90,000',
    jobType: 'full-time',
    requirements: ['Node.js experience', 'MongoDB knowledge', 'API development']
  },
  {
    title: 'Marketing Intern',
    description: 'Great opportunity for students to gain hands-on experience in digital marketing and social media management.',
    company: 'Marketing Plus',
    location: 'Remote',
    salary: '$15/hour',
    jobType: 'internship',
    requirements: ['Marketing knowledge', 'Social media skills', 'Communication skills']
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Job.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const users = await User.create(sampleUsers);
    console.log('Sample users created');

    // Create jobs (assign to recruiter)
    const recruiter = users.find(user => user.role === 'recruiter');
    const jobsWithRecruiter = sampleJobs.map(job => ({
      ...job,
      postedBy: recruiter._id
    }));

    await Job.create(jobsWithRecruiter);
    console.log('Sample jobs created');

    console.log('\n=== Sample Data Created ===');
    console.log('Recruiter Login:');
    console.log('Email: recruiter@test.com');
    console.log('Password: password123');
    console.log('\nJob Seeker Login:');
    console.log('Email: jobseeker@test.com');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();