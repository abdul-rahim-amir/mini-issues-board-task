import mongoose from 'mongoose';
import { config } from './config.js';
import User from './models/User.js';
import Issue from './models/Issue.js';

function rand(arr){ return arr[Math.floor(Math.random()*arr.length)]}

async function run() {
  await mongoose.connect(config.mongoUri);
  console.log('Seeding...');

  await User.deleteMany({});
  await Issue.deleteMany({});

  const user = await User.create({ email: 'demo@demo.com', name: 'Demo User', password: 'password' });

  const tagsPool = ['bug','ui','backend','urgent','help wanted','good first issue'];
  const statuses = ['open','in_progress','done'];
  const priorities = ['low','medium','high'];

  const issues = [];
  for (let i=1;i<=25;i++){
    issues.push({
      title: `Sample Issue #${i}`,
      description: `This is a sample issue number ${i}.`,
      status: rand(statuses),
      priority: rand(priorities),
      tags: Array.from(new Set([rand(tagsPool), rand(tagsPool)])).filter(Boolean),
      assignee: user._id,
      createdAt: new Date(Date.now() - i*86400000),
      updatedAt: new Date(Date.now() - (26-i)*3600000),
    });
  }

  await Issue.insertMany(issues);
  console.log('Seeded demo@demo.com / password with 25 issues');
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
