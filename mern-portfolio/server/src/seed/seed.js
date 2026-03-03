import dns from 'dns';

// 🔥 Force Node to use IPv4 + explicit DNS servers
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '1.1.1.1']);

import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Admin from '../models/Admin.js';
import Project from '../models/Project.js';

dotenv.config();

const sampleProjects = [
  {
    title: 'AI Resume Builder',
    description: 'A full-stack app that generates ATS-ready resumes using AI prompts.',
    githubLink: 'https://github.com/example/ai-resume-builder',
    liveLink: 'https://ai-resume-builder.example.com',
    techStack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200',
  },
  {
    title: 'Team Collaboration Hub',
    description: 'Kanban project tracker with real-time updates and team chat.',
    githubLink: 'https://github.com/example/team-collaboration-hub',
    liveLink: 'https://team-hub.example.com',
    techStack: ['MERN', 'Socket.IO', 'JWT'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200',
  },
];

const seedData = async () => {
  try {
    await connectDB();

    await Project.deleteMany();
    await Admin.deleteMany();

    await Project.insertMany(sampleProjects);

    await Admin.create({
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
    });

    console.log('Seed data inserted successfully.');
    process.exit(0);
  } catch (error) {
    console.error(`Seed error: ${error.message}`);
    process.exit(1);
  }
};

seedData();

