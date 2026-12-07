import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Job from '../models/Job.js';
import Application from '../models/Application.js';

dotenv.config();

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jobportal_db';
    await mongoose.connect(mongoUri);
    console.log('🌱 Connected to MongoDB for seeding...');

    // Clear existing data
    await Application.deleteMany({});
    await Job.deleteMany({});
    await User.deleteMany({});
    console.log('🧹 Cleaned existing database collections');

    // 1. Create Demo Users
    const recruiterUser = await User.create({
      name: 'Sarah Jenkins',
      email: 'recruiter@example.com',
      password: 'password123',
      role: 'recruiter',
      company: 'TechFlow Dynamics',
      phone: '+1 (555) 349-2180',
      bio: 'Head of Technical Talent Acquisition at TechFlow Dynamics. Hiring world-class engineers.',
    });

    const recruiter2 = await User.create({
      name: 'Marcus Vance',
      email: 'recruiter2@example.com',
      password: 'password123',
      role: 'recruiter',
      company: 'CloudScale AI',
      phone: '+1 (555) 782-9014',
      bio: 'Director of Engineering Hiring at CloudScale AI. Scaling next-gen distributed systems.',
    });

    const candidateUser = await User.create({
      name: 'Alex Morgan',
      email: 'candidate@example.com',
      password: 'password123',
      role: 'candidate',
      phone: '+1 (555) 892-4112',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Express', 'TailwindCSS', 'Docker'],
      bio: 'Full Stack Engineer with 3+ years building high-concurrency web applications.',
    });

    const candidate2 = await User.create({
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      password: 'password123',
      role: 'candidate',
      phone: '+1 (555) 601-7733',
      skills: ['Python', 'FastAPI', 'PyTorch', 'PostgreSQL', 'LangChain', 'AWS'],
      bio: 'AI/ML enthusiast focused on LLM pipelines and retrieval-augmented systems.',
    });

    console.log('👤 Created demo users (Candidate & Recruiters)');

    // 2. Create Realistic Jobs
    const jobsData = [
      {
        title: 'Senior Full Stack MERN Engineer',
        company: 'TechFlow Dynamics',
        location: 'San Francisco, CA (Remote)',
        jobType: 'Full-time',
        experienceLevel: 'Senior Level',
        salary: '$140,000 - $175,000 / yr',
        description:
          'TechFlow Dynamics is looking for an experienced Senior Full Stack Engineer to spearhead our core SaaS platform architecture. You will design and deploy scalable microservices, optimize MongoDB query performance, and craft delightful interactive React experiences.',
        responsibilities: [
          'Architect and deliver end-to-end features using Node.js, Express, and React',
          'Optimize database queries and indexing strategies for high throughput MongoDB clusters',
          'Collaborate directly with product designers and implement responsive, high-performance UI',
          'Mentor junior and mid-level developers through rigorous code reviews and architecture discussions',
        ],
        requirements: [
          '4+ years of professional experience in modern JavaScript/TypeScript and MERN stack',
          'Deep understanding of RESTful API design, JWT authentication, and state management',
          'Proficiency with Docker, CI/CD pipelines, and cloud deployment (AWS/GCP)',
          'Strong analytical thinking and proactive problem-solving mindset',
        ],
        benefits: [
          '100% remote flexibility with home office stipend',
          'Comprehensive health, dental, and vision insurance with $0 deductible',
          'Unlimited PTO and annual learning/conference budget ($2,500)',
          'Competitive 401(k) matching up to 5%',
        ],
        skills: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Docker'],
        employer: recruiterUser._id,
      },
      {
        title: 'Lead Frontend Developer (React & Next.js)',
        company: 'TechFlow Dynamics',
        location: 'New York, NY (Hybrid)',
        jobType: 'Full-time',
        experienceLevel: 'Lead / Principal',
        salary: '$160,000 - $190,000 / yr',
        description:
          'Join TechFlow Dynamics as our Lead Frontend Developer to establish design systems, mentor frontend specialists, and ensure sub-second page performance across our web applications.',
        responsibilities: [
          'Define frontend architecture guidelines and build our reusable design system',
          'Ensure exceptional web accessibility (WCAG AA), responsiveness, and cross-browser consistency',
          'Collaborate with backend engineers to integrate real-time WebSocket events and GraphQL/REST endpoints',
        ],
        requirements: [
          '6+ years frontend engineering with strong mastery of React, modern CSS, and performance optimization',
          'Experience building and maintaining scalable design token libraries or component systems',
          'Proven track record leading frontend initiatives from concept to production',
        ],
        benefits: [
          'Generous equity options',
          'Flexible hybrid work schedule (2 days in NYC office)',
          'Wellness stipend & gym membership',
          'Catered lunches and collaborative modern office space',
        ],
        skills: ['React', 'JavaScript', 'CSS3', 'Next.js', 'Web Performance'],
        employer: recruiterUser._id,
      },
      {
        title: 'Cloud Backend & DevOps Engineer',
        company: 'CloudScale AI',
        location: 'Seattle, WA (Remote)',
        jobType: 'Full-time',
        experienceLevel: 'Mid Level',
        salary: '$125,000 - $150,000 / yr',
        description:
          'CloudScale AI is scaling its real-time inference infrastructure. We are seeking a Backend Engineer with strong DevOps instincts to build resilient REST/gRPC microservices and automate containerized deployments.',
        responsibilities: [
          'Develop resilient Node.js and Go microservices handling millions of daily API transactions',
          'Implement Kubernetes manifests, Helm charts, and automated Terraform infrastructure',
          'Set up monitoring, alerting, and distributed tracing via Prometheus and Grafana',
        ],
        requirements: [
          '3+ years backend software engineering experience with Node.js or Golang',
          'Hands-on experience with Docker, Kubernetes, and AWS (EKS, RDS, S3)',
          'Familiarity with distributed caching (Redis) and message brokers (Kafka/RabbitMQ)',
        ],
        benefits: [
          'Full health coverage & life insurance',
          'Flexible work hours across US timezones',
          'Annual technology stipend ($1,500)',
          'Quarterly company off-sites in top global destinations',
        ],
        skills: ['Node.js', 'Docker', 'Kubernetes', 'AWS', 'MongoDB', 'Redis'],
        employer: recruiter2._id,
      },
      {
        title: 'Junior Software Engineer (MERN / Full Stack)',
        company: 'TechFlow Dynamics',
        location: 'Austin, TX (On-site)',
        jobType: 'Full-time',
        experienceLevel: 'Entry Level',
        salary: '$85,000 - $105,000 / yr',
        description:
          'An ideal role for an enthusiastic developer eager to grow in a high-velocity startup environment. You will contribute to production client portals, write robust unit tests, and learn from top-tier engineers.',
        responsibilities: [
          'Develop reusable React UI components and wire them to Express REST endpoints',
          'Write clean, well-tested code following repository standards and linting rules',
          'Participate in daily standups, sprint reviews, and pair programming sessions',
        ],
        requirements: [
          'Demonstrated knowledge of React, Node.js, Express, and MongoDB through projects or internships',
          'Strong understanding of HTML5, CSS layout techniques (Flexbox/Grid), and ES6+ features',
          'Eagerness to receive feedback and grow quickly as a software craftsman',
        ],
        benefits: [
          'Dedicated senior engineering mentor assigned on Day 1',
          'Paid overtime and fast-track career advancement reviews every 6 months',
          'Comprehensive health insurance',
        ],
        skills: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Git'],
        employer: recruiterUser._id,
      },
      {
        title: 'Machine Learning & AI Integration Engineer',
        company: 'CloudScale AI',
        location: 'San Francisco, CA (Hybrid)',
        jobType: 'Contract',
        experienceLevel: 'Senior Level',
        salary: '$90 - $125 / hr',
        description:
          'Contract assignment (6-12 months) focusing on building production LLM integrations, embeddings indexing, and low-latency API pipelines connecting client applications with our multimodal AI models.',
        responsibilities: [
          'Integrate OpenAI and open-weight models into customer-facing web workflows',
          'Build vector search index pipelines utilizing Pinecone/Milvus and MongoDB Atlas Vector Search',
          'Benchmark inference latency and optimize token utilization',
        ],
        requirements: [
          'Strong proficiency in Python or Node.js with production LLM application frameworks',
          'Experience building vector indexing and semantic retrieval pipelines',
          'Solid grasp of data privacy, prompt engineering, and guardrails',
        ],
        benefits: [
          'Competitive hourly rate',
          'Potential conversion to full-time permanent role',
          'Access to cutting-edge compute clusters and model APIs',
        ],
        skills: ['Python', 'Node.js', 'Vector DB', 'OpenAI', 'REST APIs'],
        employer: recruiter2._id,
      },
      {
        title: 'Product Designer (UI/UX)',
        company: 'TechFlow Dynamics',
        location: 'Remote (Global)',
        jobType: 'Full-time',
        experienceLevel: 'Mid Level',
        salary: '$110,000 - $135,000 / yr',
        description:
          'Craft intuitive, stunning product experiences for enterprise recruitment teams and job seekers alike. You will lead design sprints, conduct usability testing, and create interactive Figma prototypes.',
        responsibilities: [
          'Create high-fidelity mockups, wireframes, and design components in Figma',
          'Conduct user interviews with recruiters and job candidates to uncover pain points',
          'Collaborate with frontend engineers to ensure design fidelity during implementation',
        ],
        requirements: [
          '3+ years UX/UI design experience for responsive web and mobile applications',
          'Strong portfolio showcasing modern UI aesthetics, design systems, and micro-interactions',
          'Proficiency with Figma, modern design tokens, and user research methodologies',
        ],
        benefits: [
          'Remote-first international team',
          'Latest MacBook Pro + 4K display setup provided',
          'Generous health and parental leave policies',
        ],
        skills: ['Figma', 'UI/UX Design', 'Design Systems', 'Wireframing', 'Prototyping'],
        employer: recruiterUser._id,
      },
    ];

    const createdJobs = await Job.insertMany(jobsData);
    console.log(`💼 Created ${createdJobs.length} realistic tech jobs`);

    // 3. Create Sample Applications (for Candidate & Recruiter review demo)
    await Application.create({
      job: createdJobs[0]._id, // Senior Full Stack MERN
      applicant: candidateUser._id, // Alex Morgan
      resumeLink: 'https://alexmorgan.dev/resume.pdf',
      coverLetter:
        'I have been developing production MERN stack applications for 3+ years and have solved complex caching and concurrency challenges. I would love to bring my expertise to TechFlow Dynamics!',
      status: 'Shortlisted',
      notes: 'Strong portfolio and solid background in React performance tuning. Scheduled for phone screen.',
    });

    await Application.create({
      job: createdJobs[1]._id, // Lead Frontend Developer
      applicant: candidateUser._id, // Alex Morgan
      resumeLink: 'https://alexmorgan.dev/resume.pdf',
      coverLetter:
        'Passionate about design systems, WCAG compliance, and building micro-frontends with high responsiveness.',
      status: 'Reviewed',
      notes: 'Good candidate, evaluate for Senior Frontend if Lead role is too senior.',
    });

    await Application.create({
      job: createdJobs[0]._id, // Senior Full Stack MERN
      applicant: candidate2._id, // Priya Sharma
      resumeLink: 'https://priyasharma.io/resume.pdf',
      coverLetter:
        'Excited to apply my distributed systems and full stack background to your engineering team.',
      status: 'Pending',
    });

    console.log('📝 Seeded 3 sample applications with varying statuses (Pending, Reviewed, Shortlisted)');
    console.log('✨ Seeding completed successfully!');
    console.log('\n--- 🔑 DEMO CREDENTIALS ---');
    console.log('1. CANDIDATE: candidate@example.com / password123');
    console.log('2. RECRUITER:  recruiter@example.com  / password123');
    console.log('3. RECRUITER 2: recruiter2@example.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

seedData();
