export const LINKS = {
  email: 'as5513@srmist.edu.in',
  phone: '+91 73053 28391',
  github: 'https://github.com/abhi-git06',
  linkedin: 'https://www.linkedin.com/in/abhishek-s-149762342/',
  resume: '/Abhishek-S-Resume.pdf',
  // Paste your free Web3Forms access key here (web3forms.com) so the contact form sends straight to your inbox.
  // Leave it empty and the form opens the visitor's email app instead.
  formKey: '',
}

export const PROJECTS = [
  {
    id: 'cfvi',
    number: '01',
    title: 'Chennai Flood Vulnerability Index',
    category: 'WebGIS · Remote Sensing',
    context: 'MSSRF Internship',
    description: 'A full-stack WebGIS application for flood vulnerability mapping across Tamil Nadu districts. Satellite-based flood and inundation indices are computed in Google Earth Engine and made explorable through an interactive map.',
    tech: ['React', 'Leaflet', 'Node.js', 'Express', 'Google Earth Engine'],
    link: 'https://chennai-flood-vulnerability-index.vercel.app',
    linkLabel: 'Open live project',
    tone: 'paper',
    visual: 'map',
  },
  {
    id: 'echosign',
    number: '02',
    title: 'EchoSign — Indian Sign Language Recognition',
    category: 'Machine Learning · Accessibility',
    context: 'SRM Interclub Hackathon',
    description: 'A real-time Indian Sign Language recognition system built for a no-localhost hackathon constraint. The Random Forest model reached 99.95% accuracy on 50,859 samples.',
    tech: ['Python', 'MediaPipe', 'scikit-learn', 'Random Forest'],
    link: null,
    tone: 'accent',
    visual: 'signal',
  },
  {
    id: 'habitflow',
    number: '03',
    title: 'HabitFlow — Habit Tracking Backend',
    category: 'Backend Development',
    context: 'Personal Project',
    description: 'A backend system for habit tracking with streak logic, secure JWT authentication, and cron-based automated insight generation.',
    tech: ['Node.js', 'PostgreSQL', 'JWT', 'Cron'],
    link: null,
    tone: 'sage',
    visual: 'habit',
  },
  {
    id: 'kanban',
    number: '04',
    title: 'Kanban Board',
    category: 'Full Stack · Productivity',
    context: 'Personal Project',
    description: 'A production-ready, Trello-inspired workspace with drag-and-drop task management, authentication, and collaborative workspace support.',
    tech: ['React', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    link: 'https://github.com/abhi-git06/kanban-board',
    linkLabel: 'View on GitHub',
    tone: 'stone',
    visual: 'kanban',
  },
  {
    id: 'asr',
    number: '05',
    title: 'ASR Holidaz Travel Website',
    category: 'Full Stack · Client Work',
    context: 'Client Project',
    description: 'A customer-facing website for a real travel company, with tour packages, vehicle listings, and an admin dashboard for managing the business.',
    tech: ['React', 'Vite', 'Hono', 'tRPC', 'Drizzle ORM', 'PostgreSQL'],
    link: 'https://github.com/abhi-git06/ASR-HOLIDAZ-WEBSITE',
    linkLabel: 'View on GitHub',
    tone: 'light',
    visual: 'travel',
  },
  {
    id: 'ngo',
    number: '06',
    title: 'NGO Donation Utilization Transparency System',
    category: 'Full Stack · Civic Tech',
    context: 'DBMS Course Project, SRM',
    description: 'A platform for NGOs to track fund allocation, monitor donation utilization, and publish transparency reports through a public dashboard and admin panel.',
    tech: ['Node.js', 'Express.js', 'PostgreSQL'],
    link: 'https://github.com/abhi-git06/NGO-DONATION-UTILIZATION-AND-TRANSPARENCY-SYSTEM',
    linkLabel: 'View on GitHub',
    tone: 'dark',
    visual: 'ledger',
  },
]

export const EDUCATION = [
  {
    period: 'CLASS OF 2028',
    school: 'SRM IST — Ramapuram',
    detail: 'B.Tech, Computer Science and Engineering',
    result: '9.49 / 10 CGPA',
  },
  {
    period: '2024 · CLASS XII',
    school: 'D A V School, Adambakkam',
    detail: 'CBSE · Maths, Physics, Chemistry, Computer Science, English',
    result: '86.8%',
  },
  {
    period: '2022 · CLASS X',
    school: 'D A V School, Adambakkam',
    detail: 'CBSE · Mathematics, Science, Social Science, AI, English, Hindi',
    result: '89.67%',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'NPTEL — Data Base Management System',
    date: 'MAR 2026',
    id: 'NPTEL26CS39S553403478',
    detail: 'Relational databases, SQL, and database design principles.',
    link: 'https://drive.google.com/file/d/1XiA2MqQdnc4aQtPgfKAkl3jPV7c11LZm/view?usp=drive_link',
  },
  {
    title: 'NPTEL — Programming in Java (Elite)',
    date: 'OCT 2025',
    id: 'NPTEL25CS110S175000506',
    detail: 'Object-oriented programming, data structures, and core Java concepts.',
    link: 'https://drive.google.com/file/d/1ELOrE4V-aOhTgcpSS6GUJArzoZC2oOjn/view?usp=drive_link',
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Programming languages',
    label: '01 / FOUNDATIONS',
    skills: ['JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    title: 'Frameworks & libraries',
    label: '02 / BUILDING',
    skills: ['React', 'Node.js', 'Express.js', 'Hono', 'tRPC', 'Drizzle ORM', 'Prisma', 'scikit-learn', 'Tailwind CSS'],
  },
  {
    title: 'Data & infrastructure',
    label: '03 / SYSTEMS',
    skills: ['PostgreSQL', 'MongoDB', 'REST APIs', 'JWT', 'Cron'],
  },
  {
    title: 'Tools & technologies',
    label: '04 / WORKFLOW',
    skills: ['Git', 'Google Earth Engine', 'Leaflet', 'MediaPipe', 'Vercel', 'Render'],
  },
]