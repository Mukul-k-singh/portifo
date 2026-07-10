import {
  FaReact, FaNodeJs, FaPython, FaDocker, FaAws, FaGitAlt,
  FaGithub, FaLinkedinIn, FaTwitter, FaInstagram, FaHtml5,
  FaCss3Alt, FaDatabase, FaServer, FaCode, FaCubes, FaDesktop,
  FaGlobe, FaTerminal
} from 'react-icons/fa';
import {
  SiJavascript, SiTypescript, SiTailwindcss,
  SiMongodb, SiExpress, SiPostman
} from 'react-icons/si';
import { TbBrandCpp } from 'react-icons/tb';

// ===== Personal Information =====
export const personalInfo = {
  name: 'Mukul Kumar Singh',
  firstName: 'Mukul',
  lastName: 'Kumar Singh',
  title: 'MERN Stack Developer',
  roles: [
    'Computer Science Graduate',
    'MERN Stack Developer',
    'Backend Developer',
    'Software Engineer',
  ],
  email: 'themukulsingh9@gmail.com',
  phone: '+918534023028',
  location: 'Noida, India',
  bio: `Detail-oriented and motivated Computer Science graduate with hands-on experience in full-stack web development. Proven track record of building scalable web applications using the MERN stack, designing robust RESTful APIs, and implementing efficient data structures. A fast learner with strong problem-solving capabilities, seeking an entry-level Software Engineer role.`,
  resumeUrl: '/resume.pdf',
  socialLinks: {
    github: 'https://github.com/mukulkumarsingh',
    linkedin: 'https://linkedin.com/in/mukulkumarsingh',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
  },
};

// ===== Navigation Links =====
export const navLinks = [
  { id: 'hero', title: 'Home' },
  { id: 'about', title: 'About' },
  { id: 'skills', title: 'Skills' },
  { id: 'projects', title: 'Projects' },
  { id: 'experience', title: 'Experience' },
  { id: 'services', title: 'Services' },
  { id: 'testimonials', title: 'Testimonials' },
  { id: 'contact', title: 'Contact' },
];

// ===== Statistics =====
export const stats = [
  { label: 'Projects Built', value: 5, suffix: '+' },
  { label: 'Technologies', value: 15, suffix: '+' },
  { label: 'GitHub Repos', value: 10, suffix: '+' },
  { label: 'Internships', value: 1, suffix: '' },
];

// ===== Skills Data =====
export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, level: 85, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, level: 70, color: '#3178C6' },
      { name: 'C++', icon: TbBrandCpp, level: 75, color: '#00599C' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: FaHtml5, level: 90, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, level: 88, color: '#1572B6' },
      { name: 'React.js', icon: FaReact, level: 85, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 80, color: '#06B6D4' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, level: 82, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, level: 80, color: '#FFFFFF' },
      { name: 'REST APIs', icon: FaServer, level: 80, color: '#06B6D4' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, level: 82, color: '#47A248' },
      { name: 'Mongoose', icon: SiMongodb, level: 78, color: '#880000' },
      { name: 'SQL', icon: FaDatabase, level: 72, color: '#4169E1' },
    ],
  },
  {
    id: 'corecs',
    title: 'Core CS',
    skills: [
      { name: 'DSA', icon: FaCode, level: 80, color: '#915EFF' },
      { name: 'OOP', icon: FaCubes, level: 82, color: '#EC4899' },
      { name: 'DBMS', icon: FaDatabase, level: 78, color: '#F59E0B' },
      { name: 'Operating Systems', icon: FaDesktop, level: 72, color: '#22C55E' },
      { name: 'Computer Networks', icon: FaGlobe, level: 70, color: '#06B6D4' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt, level: 85, color: '#F05032' },
      { name: 'GitHub', icon: FaGithub, level: 85, color: '#FFFFFF' },
      { name: 'VS Code', icon: FaCode, level: 90, color: '#007ACC' },
      { name: 'Postman', icon: SiPostman, level: 78, color: '#FF6C37' },
    ],
  },
  {
    id: 'learning',
    title: 'Learning',
    skills: [
      { name: 'Python', icon: FaPython, level: 55, color: '#3776AB' },
      { name: 'AWS', icon: FaAws, level: 40, color: '#FF9900' },
      { name: 'Docker', icon: FaDocker, level: 40, color: '#2496ED' },
    ],
  },
];

// ===== Projects Data =====
export const projects = [
  {
    id: 1,
    title: 'LeetCode-Style Coding Platform',
    description: 'A full-stack MERN-based coding platform that allows users to browse, attempt, and filter coding challenges with an intuitive dashboard, authentication, and profile tracking.',
    longDescription: 'Built with React.js on the frontend and Node.js/Express.js on the backend, this platform provides a seamless coding experience. Users can register, log in securely, browse problems by difficulty, submit solutions, and track their progress over time via a personalized profile.',
    image: null,
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
    github: 'https://github.com/mukulkumarsingh',
    live: '#',
    featured: true,
    category: 'fullstack',
    features: [
      'Intuitive frontend dashboard built with React.js',
      'Browse, attempt, and filter coding challenges',
      'Robust backend APIs for problems, test cases & submissions',
      'Secure user authentication & profile tracking',
      'Dynamic progress monitoring & coding performance stats',
    ],
  },
  {
    id: 2,
    title: 'Career Guidance Platform',
    description: 'A full-stack career counseling web application to assist users in making informed professional choices with real-time data processing and high-performance backend routes.',
    longDescription: 'End-to-end design and development of a comprehensive career guidance platform using the MERN stack. Features dynamic APIs integrated with database management structures for instant, real-time decision support systems.',
    image: null,
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
    github: 'https://github.com/mukulkumarsingh',
    live: '#',
    featured: true,
    category: 'fullstack',
    features: [
      'End-to-end full-stack career counseling application',
      'Real-time data processing with dynamic APIs',
      'High-performance backend routes for secure user data',
      'Rich guidance content & user feedback mechanisms',
      'Database management for instant decision support',
    ],
  },
];

// ===== Experience Data =====
export const experiences = [
  {
    id: 1,
    role: 'MERN Stack Intern',
    company: 'Unified Mentor',
    companyUrl: 'https://unifiedmentor.com',
    duration: 'Jun 2025 – Aug 2025',
    location: 'Gurugram, India',
    description: [
      'Architected and maintained scalable web applications utilizing the MERN (MongoDB, Express.js, React.js, Node.js) tech stack',
      'Engineered and optimized secure RESTful APIs, seamlessly connecting frontend interfaces to MongoDB databases via Mongoose schemas',
      'Leveraged Git and GitHub for seamless team collaboration and successfully deployed live applications on platforms like Vercel, Netlify, and Heroku',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git'],
  },
];

// ===== Education Data =====
export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'IMS Engineering College, Ghaziabad',
    duration: 'Sept 2022 – May 2026',
    gpa: '',
  },
];

// ===== Certifications Data =====
export const certifications = [
  {
    id: 1,
    title: 'MERN Stack Development',
    issuer: 'Unified Mentor',
    date: 'August 2025',
    credentialUrl: '#',
    badge: '🚀',
  },
  {
    id: 2,
    title: 'Data Structures & Algorithms',
    issuer: 'Online Course',
    date: '2024',
    credentialUrl: '#',
    badge: '🧠',
  },
  {
    id: 3,
    title: 'Problem Solving (C++)',
    issuer: 'HackerRank / LeetCode',
    date: '2024',
    credentialUrl: '#',
    badge: '💻',
  },
  {
    id: 4,
    title: 'Web Development Fundamentals',
    issuer: 'Online Course',
    date: '2023',
    credentialUrl: '#',
    badge: '🌐',
  },
];

// ===== Services Data =====
export const services = [
  {
    id: 1,
    title: 'MERN Stack Development',
    description: 'End-to-end web application development using MongoDB, Express.js, React.js, and Node.js — from concept to deployment.',
    icon: '🚀',
    features: ['React SPAs', 'REST API Development', 'MongoDB Integration', 'Deployment'],
  },
  {
    id: 2,
    title: 'Backend Development',
    description: 'Building robust, secure, and scalable server-side applications with Node.js, Express.js, and well-structured databases.',
    icon: '⚙️',
    features: ['Node.js / Express.js', 'RESTful APIs', 'Authentication', 'Database Design'],
  },
  {
    id: 3,
    title: 'Frontend Development',
    description: 'Creating responsive, interactive, and visually appealing user interfaces with React.js and modern CSS frameworks.',
    icon: '🎨',
    features: ['React.js', 'Tailwind CSS', 'Responsive Design', 'Component Architecture'],
  },
  {
    id: 4,
    title: 'Problem Solving & DSA',
    description: 'Strong foundation in Data Structures & Algorithms with problem-solving skills honed through competitive programming practice.',
    icon: '🧠',
    features: ['Data Structures', 'Algorithms', 'Optimization', 'Code Quality'],
  },
];

// ===== Testimonials Data =====
export const testimonials = [
  {
    id: 1,
    name: 'Internship Supervisor',
    role: 'Team Lead',
    company: 'Unified Mentor',
    text: 'Mukul demonstrated exceptional dedication and a strong grasp of the MERN stack during his internship. His ability to quickly learn new technologies and deliver quality work was impressive.',
    avatar: null,
    rating: 5,
  },
  {
    id: 2,
    name: 'Prof. Sharma',
    role: 'Faculty Advisor',
    company: 'IMS Engineering College',
    text: 'Mukul is a diligent student with a solid foundation in Computer Science fundamentals. His project work on the LeetCode-style platform showcased his practical development skills.',
    avatar: null,
    rating: 5,
  },
  {
    id: 3,
    name: 'Project Teammate',
    role: 'B.Tech Peer',
    company: 'IMS Engineering College',
    text: 'Working with Mukul on our Career Guidance Platform was a great experience. He took ownership of the backend architecture and delivered clean, well-documented APIs.',
    avatar: null,
    rating: 5,
  },
  {
    id: 4,
    name: 'Coding Mentor',
    role: 'Senior Developer',
    company: 'Online Community',
    text: 'Mukul has a strong problem-solving mindset and is always eager to learn. His consistent practice in DSA and dedication to full-stack development sets him apart as a fresher.',
    avatar: null,
    rating: 5,
  },
];

// ===== Blog Posts Data =====
export const blogPosts = [
  {
    id: 1,
    title: 'How I Built a LeetCode-Style Coding Platform with the MERN Stack',
    excerpt: 'A walkthrough of designing a coding challenge platform from scratch — covering authentication, problem management, and user progress tracking.',
    date: 'June 2025',
    readTime: '8 min read',
    category: 'MERN Stack',
    url: '#',
  },
  {
    id: 2,
    title: 'Understanding RESTful API Design Patterns for Backend Development',
    excerpt: 'Best practices for structuring Express.js APIs, handling errors gracefully, and connecting to MongoDB with Mongoose schemas.',
    date: 'May 2025',
    readTime: '10 min read',
    category: 'Backend',
    url: '#',
  },
  {
    id: 3,
    title: 'My Journey from CS Student to MERN Stack Developer',
    excerpt: 'Lessons learned, technologies explored, and the mindset shift from academic programming to building real-world web applications.',
    date: 'April 2025',
    readTime: '6 min read',
    category: 'Career',
    url: '#',
  },
];

// ===== Social Links with Icons =====
export const socialLinks = [
  { name: 'GitHub', icon: FaGithub, url: personalInfo.socialLinks.github },
  { name: 'LinkedIn', icon: FaLinkedinIn, url: personalInfo.socialLinks.linkedin },
  { name: 'Twitter', icon: FaTwitter, url: personalInfo.socialLinks.twitter },
  { name: 'Instagram', icon: FaInstagram, url: personalInfo.socialLinks.instagram },
];

// ===== Project Filter Categories =====
export const projectFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
];
