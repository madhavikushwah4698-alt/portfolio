import type { TechIconKey } from '../components/TechBrandIcons';

export type ProjectCategory = 'full-stack' | 'frontend';

export interface ProjectDemoVideo {
  mp4Src: string;
  webmSrc?: string;
  posterSrc: string;
}

export interface ProjectSlide {
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: string;
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  techStack: string[];
  highlights: string[];
  engineeringDecisions: string[];
  liveUrl: string | null;
  demoVideo?: ProjectDemoVideo | null;
  slides?: ProjectSlide[] | null;
  preserveScreenshot?: boolean;
  githubUrl: string | null;
  imageSrc: string;
  imageAlt: string;
}

export interface SkillGroup {
  id: string;
  iconKey: 'languages' | 'frontend' | 'backend' | 'database' | 'tools' | 'concepts';
  category: string;
  description: string;
  technologies: { name: string; iconKey: TechIconKey }[];
  appliedIn: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  timeframe: string;
  location: string;
  summary: string;
  bullets: string[];
}

export interface EducationEntry {
  id: string;
  iconKey: 'degree' | 'school' | 'practice';
  degree: string;
  institution: string;
  timeframe: string;
  expectedGraduation?: string;
  metric?: string;
  summary: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl: string | null;
}

export interface AchievementEntry {
  id: string;
  iconKey: 'hackathon' | 'projects' | 'practice' | 'internship';
  kindLabel: string;
  title: string;
  description: string;
  meta: string;
}

export interface CodingProfileEntry {
  id: string;
  iconKey: 'github' | 'leetcode' | 'hackerrank';
  platform: string;
  handle: string;
  description: string;
  stats: { label: string; value: string }[];
  url: string | null;
}

export const MARQUEE_TECH_LOGOS: { name: string; iconKey: TechIconKey }[] = [
  { name: 'React.js', iconKey: 'react' },
  { name: 'Node.js', iconKey: 'nodejs' },
  { name: 'Express.js', iconKey: 'express' },
  { name: 'MongoDB', iconKey: 'mongodb' },
  { name: 'JavaScript', iconKey: 'javascript' },
  { name: 'HTML5', iconKey: 'html5' },
  { name: 'CSS3', iconKey: 'css3' },
  { name: 'Git', iconKey: 'git' },
  { name: 'GitHub', iconKey: 'github' },
];

export const PORTFOLIO_PROFILE = {
  monogram: 'M',
  brandTitle: 'Madhavi Kushwah',
  name: 'Madhavi Kushwah',
  role: 'Full Stack Developer · MERN Stack · Indore, India',
  heroKicker: 'Full Stack Developer  ·  MERN Stack  ·  Indore, India',
  headline: 'Building meaningful digital experiences through code and creativity.',
  supportingText:
    "I'm Madhavi Kushwah, a full stack developer working across the MERN stack with a strong eye for clean, intuitive UI/UX and thoughtful interface design.",
  portraitSrc: '/pod-photo.png',
  portraitAlt: 'Portrait of Madhavi Kushwah, Full Stack Developer',
  location: 'Indore, Madhya Pradesh, India',
  email: 'madhavikushwah4698@gmail.com',
  links: {
    linkedin: null as string | null,
    github: null as string | null,
    resume: null as string | null,
  },
};

export const ABOUT_CONTENT = {
  heading: 'About Me',
  paragraphs: [
    "I'm a Full Stack Developer based in Indore, Madhya Pradesh, pursuing a B.Tech in Computer Science Engineering at Prestige Institute of Engineering Management and Research. My focus sits at the intersection of structured backend workflows and clear, user-centered frontend interfaces.",
    'My practical foundation comes from building and shipping complete applications — an academic access and timetable portal, a real-time Socket.IO emergency alert platform, and a responsive brand website in semantic HTML5, CSS3, and vanilla JavaScript — alongside four months of industry internship work testing live ordering flows and refining MongoDB schemas.',
    'Outside project builds, I continue strengthening data structures and algorithmic problem solving through regular practice on LeetCode and HackerRank as well as collaborative hackathon sprints.',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    iconKey: 'languages',
    category: 'Programming Languages',
    description:
      'Used to structure application logic, asynchronous API calls, and interactive browser state.',
    technologies: [
      { name: 'JavaScript (ES6+)', iconKey: 'javascript' },
    ],
    appliedIn: 'Prestige Institute Access Portal, CrisisConnect, Coffee Shop Website',
  },
  {
    id: 'frontend',
    iconKey: 'frontend',
    category: 'Frontend Development',
    description:
      'Building component-driven views, responsive grids, role-specific dashboards, and accessible interactive flows.',
    technologies: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
    appliedIn: 'Prestige Institute Access Portal, CrisisConnect, Coffee Shop Website',
  },
  {
    id: 'backend',
    iconKey: 'backend',
    category: 'Backend Development',
    description:
      'Implementing REST APIs, JWT authentication, role-based permissions, and real-time event broadcasting.',
    technologies: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'Socket.IO', iconKey: 'socketio' },
    ],
    appliedIn: 'Prestige Institute Access Portal, CrisisConnect',
  },
  {
    id: 'database',
    iconKey: 'database',
    category: 'Databases',
    description:
      'Designing document schemas, managing timetable and user records, and validating queries for consistent reporting.',
    technologies: [
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'Mongoose', iconKey: 'mongoose' },
    ],
    appliedIn: 'Prestige Institute Access Portal, CrisisConnect, NexisparkX Internship',
  },
  {
    id: 'tools',
    iconKey: 'tools',
    category: 'Tools and Platforms',
    description:
      'Version control, development environment setup, and production deployment workflows.',
    technologies: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Vercel', iconKey: 'vercel' },
      { name: 'VS Code', iconKey: 'vscode' },
    ],
    appliedIn: 'All project workflows and deployments',
  },
  {
    id: 'concepts',
    iconKey: 'concepts',
    category: 'Core Concepts',
    description:
      'MERN full-stack architecture, JWT role-based access control, RESTful API design, Socket.IO real-time messaging, and functional QA testing.',
    technologies: [
      { name: 'MERN Architecture', iconKey: 'mern' },
      { name: 'JWT Auth & RBAC', iconKey: 'jwt' },
      { name: 'REST APIs', iconKey: 'restapi' },
      { name: 'Functional Testing', iconKey: 'testing' },
    ],
    appliedIn: 'Prestige Institute Access Portal, CrisisConnect, NexisparkX Internship',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prestige-institute-access-portal',
    title: 'Prestige Institute Access Portal',
    categoryLabel: 'Academic Management · Full Stack Web App',
    summary:
      'A full-stack academic management platform designed to simplify institute access, faculty management, and semester-wise timetable scheduling.',
    problem:
      'Managing faculty records, semester timetables, and student lists across departments manually makes scheduling updates error-prone and hard to distribute.',
    solution:
      'Built a centralized full-stack portal with separated Admin Console and Faculty Portal access, Excel directory upload controls, semester lab and lecture scheduling modals, and print-ready weekly schedules.',
    contribution:
      'Developed the role-based sign-in and approval flows, Admin timetable views for B.Tech and M.Tech semesters, Excel faculty/student directory workflows, and the Faculty My Schedule & printable layout.',
    techStack: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
    ],
    highlights: [
      'Secure Institute Access',
      'Faculty Management',
      'Semester-wise Timetable Scheduling',
      'Lab and Lecture Scheduling',
      'Printable Faculty Schedules',
    ],
    engineeringDecisions: [
      'Separated Admin Console scheduling controls from the Faculty Portal read/print views based on verified user approval status.',
      'Supported Excel upload alongside manual slot-editing modals so coordinators can import existing institute rosters cleanly.',
      'Designed a dedicated printable weekly timetable layout for direct faculty handoff and schedule verification.',
    ],
    liveUrl: null,
    preserveScreenshot: true,
    slides: [
      {
        src: '/prestige-slides/01-prestige.png',
        alt: 'Prestige Institute Access Portal staff and faculty sign-in interface',
      },
      {
        src: '/prestige-slides/02-faculty-directory.png',
        alt: 'Faculty directory upload via Excel and teacher management screen',
      },
      {
        src: '/prestige-slides/03-timetable-modal.png',
        alt: 'Admin Console timetable schedule modal for M.Tech Semester 1',
      },
      {
        src: '/prestige-slides/04-btech-timetable.png',
        alt: 'Timetable B.Tech Semester 1 Section A view with Excel and student list controls',
      },
      {
        src: '/prestige-slides/05-faculty-dashboard.png',
        alt: 'Approved faculty profile and access status dashboard',
      },
      {
        src: '/prestige-slides/06-my-schedule.png',
        alt: 'Faculty Portal My Schedule view with assigned weekly timetable slots',
      },
      {
        src: '/prestige-slides/07-print-schedule.png',
        alt: 'Printable faculty schedule layout showing assigned weekly classes',
      },
    ],
    githubUrl: null,
    imageSrc: '/prestige-slides/01-prestige.png',
    imageAlt: 'Prestige Institute Access Portal staff and faculty sign-in interface screenshot',
  },
  {
    id: 'crisis-connect',
    title: 'CrisisConnect – Real-Time Emergency Alert System',
    categoryLabel: 'Real-Time Emergency Alert Platform · MERN Stack',
    summary:
      'A real-time emergency alert platform built on the MERN stack with JWT authentication, role-based guest and admin access, Socket.IO live communication, and categorized SOS dispatch.',
    problem:
      'During urgent fire, medical, or security incidents, relying on manual page refreshes or unstructured messages slows down alert visibility for coordinators.',
    solution:
      'Implemented a real-time SOS alert system where authenticated guests and administrators connect over Socket.IO to dispatch and receive categorized incident alerts immediately.',
    contribution:
      'Built the JWT authentication flow with role-based registration, integrated Socket.IO real-time alert broadcasting, and structured SOS dispatch controls for fire, medical, and security incidents.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT Authentication',
    ],
    highlights: [
      'Real-time Socket.IO event communication for instant alert delivery',
      'JWT authentication with role-based guest and admin access',
      'Categorized SOS dispatch for fire, medical, and security incidents',
    ],
    engineeringDecisions: [
      'Used Socket.IO event channels alongside REST endpoints so active responders receive incident updates without polling.',
      'Enforced JWT token verification and explicit role separation between guest dispatchers and admin responders.',
    ],
    liveUrl: 'https://security-system-frontend-nine.vercel.app/',
    demoVideo: {
      mp4Src: '/videos/crisisconnect-demo.mp4',
      webmSrc: '/videos/crisisconnect-demo.webm',
      posterSrc: '/videos/crisisconnect-poster.jpg',
    },
    preserveScreenshot: true,
    slides: [
      {
        src: '/crisisconnect-slides/01-auth-login.jpg',
        alt: 'CrisisConnect Secure Authentication Node login screen for verified guests and personnel',
      },
      {
        src: '/crisisconnect-slides/02-guest-registration.jpg',
        alt: 'Role-based registration screen with Guest Signup and Admin Signup access controls',
      },
      {
        src: '/crisisconnect-slides/03-guest-sos-fire.jpg',
        alt: 'Emergency Guest Interface displaying one-tap Fire Emergency SOS dispatch card',
      },
      {
        src: '/crisisconnect-slides/04-guest-sos-medical.jpg',
        alt: 'Emergency Guest Interface displaying instant Medical Help SOS alert panel',
      },
      {
        src: '/crisisconnect-slides/05-guest-sos-security.jpg',
        alt: 'Emergency Guest Interface Security Alert card with optional incident message box and venue network status',
      },
    ],
    githubUrl: null,
    imageSrc: '/crisisconnect-slides/01-auth-login.jpg',
    imageAlt: 'CrisisConnect Secure Authentication Node live interface',
  },
  {
    id: 'coffee-shop-website',
    title: 'Coffee Shop Website',
    categoryLabel: 'Frontend Website Implementation · HTML5 / CSS3 / JS',
    summary:
      'A frontend-focused website implementation in semantic HTML5, CSS3, and vanilla JavaScript, emphasizing responsive layout grids, CSS transitions, and interactive carousel behavior.',
    problem:
      'Delivering a polished, responsive multi-section coffee brand website with smooth motion and interactive browsing without heavy frontend framework overhead.',
    solution:
      'Built a clean static frontend with custom CSS3 layout and transition choreography paired with vanilla JavaScript for navigation and interactive carousel controls.',
    contribution:
      'Designed and coded the responsive page structure, CSS animations and hover states, and vanilla JavaScript carousel interactions.',
    techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Responsive UI'],
    highlights: [
      'Responsive grid layout tuned across desktop, tablet, and mobile screens',
      'CSS animations and smooth interactive transitions',
      'Vanilla JavaScript carousel and navigation controls',
    ],
    engineeringDecisions: [
      'Built purely with HTML5, CSS3, and vanilla JavaScript to keep markup lightweight and page loads fast.',
      'Applied modular CSS breakpoints and hardware-friendly transitions for smooth scrolling and carousel feedback.',
    ],
    liveUrl: 'https://ncb-nu.vercel.app/',
    demoVideo: {
      mp4Src: '/videos/coffee-shop-demo.mp4',
      webmSrc: '/videos/coffee-shop-demo.webm',
      posterSrc: '/videos/coffee-shop-poster.jpg',
    },
    slides: [
      {
        src: '/coffee-shop-slides/01-hero.jpg',
        alt: 'Nothing Before Coffee hero showcase — Experience the Art of Coffee',
      },
      {
        src: '/coffee-shop-slides/02-menu.jpg',
        alt: 'Coffee Menu section featuring Americano and Cappuccino product cards',
      },
      {
        src: '/coffee-shop-slides/03-signature-cold-coffee.jpg',
        alt: 'Signature cold coffee spotlight section with floating roasted beans',
      },
      {
        src: '/coffee-shop-slides/04-gallery-carousel.jpg',
        alt: 'Interactive Our Gallery customer photo carousel with slide controls',
      },
    ],
    githubUrl: null,
    imageSrc: '/coffee-shop-slides/01-hero.jpg',
    imageAlt: 'Homepage preview of Nothing Before Coffee responsive website',
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'nexisparkx-intern',
    role: 'Software Development Intern',
    organization: 'NexisparkX Technologies, Indore',
    timeframe: 'January 2026 – April 2026',
    location: 'Indore, India · On-site',
    summary:
      'Four months on a live food-ordering product, working between quality assurance, MongoDB schema consistency, and frontend refinements.',
    bullets: [
      'Executed end-to-end functional testing across live ordering flows and documented edge cases with reproducible steps.',
      'Prepared and reviewed MongoDB schemas to keep reporting queries consistent as product features expanded.',
      'Translated team user-flow feedback into targeted frontend fixes for smoother checkout and order tracking interactions.',
    ],
  },
  {
    id: 'freelance-academic',
    role: 'Independent Software Development',
    organization: 'Self-directed, Indore',
    timeframe: '2023 – Present',
    location: 'Remote',
    summary:
      'Designing and building web applications end to end, from schema modeling and API design to responsive frontend interfaces.',
    bullets: [
      'Built CrisisConnect, a real-time emergency alert platform using JWT role-based authentication and Socket.IO broadcasts.',
      'Developed the Prestige Institute Access Portal for academic sign-in, Excel directory management, and semester timetable workflows.',
      'Shipped the Coffee Shop website as a responsive HTML5, CSS3, and vanilla JavaScript frontend focused on layout and motion detail.',
    ],
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'btech-cse',
    iconKey: 'degree',
    degree: 'B.Tech, Computer Science Engineering',
    institution: 'Prestige Institute of Engineering Management and Research, Indore',
    timeframe: '2023 – Present',
    expectedGraduation: 'Expected Graduation: 2027',
    metric: 'CGPA: 7.65 / 10',
    summary:
      'Coursework in data structures, databases, operating systems and web technologies, applied through project-based builds.',
  },
  {
    id: 'higher-secondary',
    iconKey: 'school',
    degree: 'Higher Secondary – Science (PCM)',
    institution: 'Madhya Pradesh Board',
    timeframe: 'Completed 2021',
    metric: 'Grade: A+',
    summary:
      'Mathematics, physics and computer science — where the first web pages were built and an early interest in UI development started.',
  },
];

export const CERTIFICATION_ENTRIES: CertificationEntry[] = [
  {
    id: 'udemy-mern',
    title: 'Full Stack Web Development (MERN)',
    issuer: 'Udemy',
    year: '2024',
    credentialUrl: null,
  },
  {
    id: 'fcc-js',
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    year: '2023',
    credentialUrl: null,
  },
  {
    id: 'fcc-rwd',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: '2023',
    credentialUrl: null,
  },
  {
    id: 'mongodb-basics',
    title: 'MongoDB Basics',
    issuer: 'MongoDB University',
    year: '2024',
    credentialUrl: null,
  },
];

export const ACHIEVEMENT_ENTRIES: AchievementEntry[] = [
  {
    id: 'hackathon-crisisconnect',
    iconKey: 'hackathon',
    kindLabel: 'Hackathon Participation',
    title: 'Hackathon build — CrisisConnect',
    description:
      'Collaborated in a small team during a hackathon to build a working real-time emergency alert prototype with JWT role checks and Socket.IO alert dispatch.',
    meta: 'Team Build · 2024',
  },
  {
    id: 'three-deployed-projects',
    iconKey: 'projects',
    kindLabel: 'Shipped & Verified Work',
    title: 'Three end-to-end web projects built',
    description:
      'CrisisConnect and the Coffee Shop website are live and linked directly from Projects, alongside verified multi-screen walkthroughs of the Prestige Institute Access Portal.',
    meta: 'Portfolio Builds · 2023 – 2025',
  },
  {
    id: 'problems-solved',
    iconKey: 'practice',
    kindLabel: 'Algorithmic Practice',
    title: '200+ problems solved',
    description:
      'Consistent problem-solving practice across LeetCode and HackerRank covering arrays, strings, hashing, and dynamic programming fundamentals.',
    meta: 'Continuous Practice',
  },
  {
    id: 'internship-completed',
    iconKey: 'internship',
    kindLabel: 'Internship Completion',
    title: 'Industry internship completed',
    description:
      'Completed a software development internship at NexisparkX Technologies with functional QA coverage and MongoDB schema documentation handed over to the team.',
    meta: 'NexisparkX Technologies · 2024',
  },
];

export const CODING_PROFILES: CodingProfileEntry[] = [
  {
    id: 'github',
    iconKey: 'github',
    platform: 'GitHub',
    handle: '',
    description: 'MERN projects, frontend experiments and source repositories.',
    stats: [],
    url: null,
  },
  {
    id: 'leetcode',
    iconKey: 'leetcode',
    platform: 'LeetCode',
    handle: '',
    description: 'Data structures and algorithmic problem solving in JavaScript.',
    stats: [],
    url: null,
  },
  {
    id: 'hackerrank',
    iconKey: 'hackerrank',
    platform: 'HackerRank',
    handle: '',
    description: 'JavaScript, SQL and core programming skill tracks.',
    stats: [],
    url: null,
  },
];
