export type ProjectCategory = 'All' | 'Full-Stack' | 'Systems & 3D' | 'Research & ML';
export type ProjectSymbolKind = 'store' | 'workflow' | 'telemetry' | 'research';
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ProjectItem {
  id: string;
  index: string;
  symbol: ProjectSymbolKind;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  architectureNote: string;
  stack: string[];
  highlights: string[];
  challenges: string[];
  previewDomain: string;
  previewImage?: string;
  liveUrl?: string;
  githubUrl: string;
  featured?: boolean;
}

export interface ArchiveRepo {
  name: string;
  language: string;
  description: string;
  githubUrl: string;
  updatedAt: string;
  stars: number;
}

export interface EducationItem {
  degree: string;
  institution: string;
  boardOrLocation: string;
  period: string;
  metricLabel: string;
  metricValue: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
  year: string;
  credentialId?: string;
  credentialUrl?: string;
  credentialType?: 'pdf' | 'image';
}

export interface SkillDetailItem {
  name: string;
  level: SkillLevel;
  context: string;
}

export interface SkillGroup {
  category: string;
  iconKey: 'code' | 'layout' | 'database' | 'wrench';
  items: string[];
  detailedItems: SkillDetailItem[];
}

export interface JourneyItem {
  id: string;
  period: string;
  type: 'research' | 'engineering' | 'simulation' | 'community';
  title: string;
  organization: string;
  summary: string;
  tags: string[];
}

export interface StatMetric {
  id: string;
  numericTarget: number;
  decimals: number;
  suffix: string;
  prefix?: string;
  label: string;
  staticDisplay?: string;
}

export const PROFILE = {
  brandName: 'Niazul Naim',
  fullName: 'Md. Niazul Islam Naim',
  role: 'Full-Stack Developer',
  discipline: 'Computer Science & Engineering',
  location: 'Dhaka, Bangladesh',
  email: 'niajulnaim@gmail.com',
  phone: '+880 1521-778159',
  whatsappUrl: 'https://wa.me/8801521778159',
  githubUrl: 'https://github.com/Niazul11',
  githubHandle: 'Niazul11',
  linkedinUrl: 'https://www.linkedin.com/in/niazulnaim',
  linkedinHandle: 'in/niazulnaim',
  cvPdfPath: '/assets/docs/Md_Niazul_Islam_Naim_CV.pdf',
  cvDownloadName: 'Md_Niazul_Islam_Naim_CV.pdf',
  headlineTagline:
    'Building clean, reliable web applications using React, TypeScript, Node.js, Express.js, PostgreSQL, and Three.js.',
  summary:
    'Computer Science & Engineering final-year student at Daffodil International University building React, TypeScript, and Node.js applications.',
  aboutExtended:
    'Work includes full-stack web platforms, garment export management systems, Three.js 3D simulations, and symptom-based dengue ML research.',
};

export const HERO_STATS: StatMetric[] = [
  {
    id: 'projects',
    numericTarget: 4,
    decimals: 0,
    suffix: '',
    label: 'Featured Systems',
  },
  {
    id: 'repositories',
    numericTarget: 11,
    decimals: 0,
    suffix: '',
    label: 'Public Repositories',
  },
  {
    id: 'technologies',
    numericTarget: 12,
    decimals: 0,
    suffix: '+',
    label: 'Core Technologies',
  },
  {
    id: 'graduation',
    numericTarget: 2026,
    decimals: 0,
    suffix: '',
    prefix: 'Dec ',
    label: 'Graduating',
    staticDisplay: 'Dec 2026',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'techpulse',
    index: '01',
    symbol: 'store',
    title: 'TECHPULSE',
    subtitle: 'Electronics E-Commerce Platform',
    category: 'Full-Stack',
    year: '2026',
    role: 'Full-Stack Developer',
    previewDomain: 'techpulse-sooty.vercel.app',
    previewImage: '/assets/projects/techpulse-preview.png',
    summary:
      'An online electronics shop for Bangladesh where customers browse products, keep a cart and wishlist, and place cash-on-delivery orders.',
    problem:
      'Small electronics sellers need a simple online shop that customers can use on a phone, with accounts, saved items and order history.',
    solution:
      'Built a React storefront with its own Express.js API and PostgreSQL database: email sign-in, a wishlist per user, checkout with delivery charge by area, and each customer’s order history.',
    architectureNote:
      'React + TypeScript frontend calling an Express.js REST API on PostgreSQL. Login uses bcrypt and JWT, and every wishlist and order query is limited to the signed-in customer.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Tailwind CSS'],
    highlights: [
      'Product search, category tabs, brand and price filters, sorting and a product page with specifications.',
      'Cart saved in the browser, wishlist saved to the user’s account, and checkout with ৳80 / ৳150 delivery charge and cash on delivery.',
      'Order prices come from the database, and stock is checked and reduced inside one transaction.',
    ],
    challenges: [
      'Stopping two customers from buying the last item at the same time, using a single SQL update that only succeeds when stock is left.',
      'Working out prices on the server instead of trusting the browser, so nobody can change a price before ordering.',
    ],
    liveUrl: 'https://techpulse-sooty.vercel.app',
    githubUrl: 'https://github.com/Niazul11/techpulse',
    featured: true,
  },
  {
    id: 'threadflow',
    index: '02',
    symbol: 'workflow',
    title: 'ThreadFlow',
    subtitle: 'Garment Manufacturing & Export Management System',
    category: 'Full-Stack',
    year: '2026',
    role: 'Full-Stack Developer',
    previewDomain: 'threadflow-five.vercel.app',
    previewImage: '/assets/projects/threadflow-preview.png',
    summary:
      'A web app for a garment export factory that follows each buyer order from booking to shipment: production output, quality checks and shipped quantities.',
    problem:
      'Factory teams often track orders, daily sewing output and QC results in separate spreadsheets, so it is hard to see which orders are running late.',
    solution:
      'Built one place where merchandisers book orders, the production team logs daily output and inspections, and everyone sees each order’s stage and delivery risk.',
    architectureNote:
      'React frontend with an Express.js REST API and PostgreSQL. Login uses JWT, and each route checks the user’s role (admin, merchandiser or production) before it runs.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Tailwind CSS'],
    highlights: [
      'Orders, buyers, daily sewing output, quality inspections and shipment, with each order’s stage worked out from its quantities.',
      'Dashboard with open orders, order value, late orders and shipments due in the next 30 days.',
      'JWT login with three roles: admin, merchandiser and production.',
    ],
    challenges: [
      'Making sure a shipment can never exceed the pieces that passed quality check.',
      'Keeping the API small and readable with plain SQL queries instead of a heavy framework.',
    ],
    liveUrl: 'https://threadflow-five.vercel.app',
    githubUrl: 'https://github.com/Niazul11/threadflow',
    featured: true,
  },
  {
    id: 'drop-tower',
    index: '03',
    symbol: 'telemetry',
    title: 'Drop-Tower Telemetry Lab',
    subtitle: 'Interactive 3D Physics & Telemetry Simulation',
    category: 'Systems & 3D',
    year: '2026',
    role: 'WebGL & Full-Stack Developer',
    previewDomain: 'drop-tower-telemetry-lab.vercel.app',
    previewImage: '/assets/projects/drop-tower-preview.png',
    summary:
      'A real-time 3D vertical drop-tower physics lab rendering live free-fall kinematics, braking deceleration curves, and frame-accurate telemetry.',
    problem:
      'Standard physics textbooks present free-fall kinematics and magnetic braking as static equations rather than interactive time-series experiments.',
    solution:
      'Created an interactive Three.js WebGL vertical drop-tower rig paired with decoupled kinematic solvers and real-time HUD telemetry sampling.',
    architectureNote:
      'Built on Three.js and WebGL inside a TypeScript React shell with decoupled kinematic solvers and real-time telemetry state sampling.',
    stack: ['React', 'TypeScript', 'Three.js', 'WebGL'],
    highlights: [
      'Engineered an interactive 3D drop-tower test rig with adjustable drop parameters and live motion playback.',
      'Paired WebGL rendering with real-time velocity, acceleration, and altitude telemetry readouts.',
      'Deployed live on Vercel for interactive browser experimentation.',
    ],
    challenges: [
      'Keeping Three.js requestAnimationFrame physics stepping decoupled from React state to sustain smooth 60fps rendering.',
      'Calibrating impact deceleration curves so telemetry charts stay synchronized with the 3D carriage position.',
    ],
    liveUrl: 'https://drop-tower-telemetry-lab.vercel.app',
    githubUrl: 'https://github.com/Niazul11/drop-tower-telemetry-lab',
    featured: false,
  },
  {
    id: 'dengue-ml',
    index: '04',
    symbol: 'research',
    title: 'Early Dengue Detection',
    subtitle: 'Symptom-Based Machine Learning Research',
    category: 'Research & ML',
    year: '2026',
    role: 'Undergraduate Researcher · Co-first author',
    previewDomain: 'dengue-ml-website.vercel.app',
    previewImage: '/assets/projects/dengue-ml-preview.png',
    summary:
      'Hospital-based study of how well reported symptoms separate dengue-positive from dengue-negative patients, with an open dataset of 1,018 patients and a research demo that runs in the browser.',
    problem:
      'Early dengue symptoms frequently overlap with common viral fevers, and a lab test is not always close by, which delays diagnosis.',
    solution:
      'Collected questionnaire answers from 1,018 patients at Dhaka Medical College Hospital with approval from the DIU Research Ethics Committee, published the data on Mendeley Data, and compared five machine learning models with a leakage-aware split.',
    architectureNote:
      'Python and scikit-learn pipeline; the trained neural network also runs in the browser on the project website.',
    stack: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'JavaScript'],
    highlights: [
      'Interviewed 1,018 patients at Dhaka Medical College Hospital (July to October 2026): dengue-positive inpatients in the Dengue Ward and dengue-negative outpatients at the testing area.',
      'Published the dataset on Mendeley Data (doi.org/10.17632/t2h5528tc4.1).',
      'The best models reached 98.99% accuracy and 99.15% recall on 198 held-out responses. Patients already knew their test result, so these scores probably overstate what is possible before testing.',
      'Co-first author (equal contribution) of a journal paper on the study, under supervisor review.',
    ],
    challenges: [
      'Separating dengue-positive symptom signatures from seasonal viral fevers with overlapping fever and body-ache patterns.',
      'Checking how much the results depend on answers that patients gave after already knowing their test result.',
    ],
    liveUrl: 'https://dengue-ml-website.vercel.app',
    githubUrl: 'https://github.com/Niazul11/dengue-symptom-ml',
    featured: false,
  },
];

export const ARCHIVE_REPOS: ArchiveRepo[] = [
  {
    name: 'Hut-Bazar-OpenGL',
    language: 'C++',
    description: 'Interactive 2D/3D computer graphics scene modeling a traditional market environment using OpenGL.',
    githubUrl: 'https://github.com/Niazul11/Hut-Bazar-OpenGL',
    updatedAt: '2026',
    stars: 1,
  },
  {
    name: 'file-system-simulator',
    language: 'TypeScript',
    description: 'Unix-style file system on a simulated disk, with inodes, a write-ahead journal and crash recovery shown block by block.',
    githubUrl: 'https://github.com/Niazul11/file-system-simulator',
    updatedAt: '2026',
    stars: 0,
  },
];

export const JOURNEY_TIMELINE: JourneyItem[] = [
  {
    id: 'research-2026',
    period: '2026 — Present',
    type: 'research',
    title: 'Undergraduate Researcher',
    organization: 'Daffodil International University · Dhaka Medical College Hospital',
    summary:
      'Studying early dengue detection from patient symptoms: interviewed 1,018 patients, published an open dataset and compared five machine learning models.',
    tags: ['Python', 'scikit-learn', 'Research'],
  },
  {
    id: 'fullstack-2026',
    period: '2025 — 2026',
    type: 'engineering',
    title: 'Full-Stack Web Developer',
    organization: 'TECHPULSE & ThreadFlow',
    summary:
      'Built full-stack React and TypeScript web applications backed by Node.js, Express.js and PostgreSQL.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'webgl-2026',
    period: '2026',
    type: 'simulation',
    title: '3D WebGL & Graphics Developer',
    organization: 'Drop-Tower Telemetry Lab & OpenGL',
    summary:
      'Created interactive Three.js WebGL physics simulations and OpenGL scenes with live kinematic readouts.',
    tags: ['Three.js', 'WebGL', 'C++ / OpenGL'],
  },
  {
    id: 'community-2023',
    period: '2023 — Present',
    type: 'community',
    title: 'Active Member',
    organization: 'DIU Computer & Programming Club',
    summary:
      'Joining problem-solving sessions, software engineering workshops, and collaborative code reviews.',
    tags: ['Problem Solving', 'Workshops', 'Teamwork'],
  },
];

export const CURRENTLY_LEARNING: string[] = [
  'Next.js App Router',
  'Docker & CI/CD',
  'Playwright Testing',
  'Design Systems',
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Science in Computer Science and Engineering',
    institution: 'Daffodil International University',
    boardOrLocation: 'Dhaka, Bangladesh',
    period: 'Expected December 2026',
    metricLabel: 'Focus',
    metricValue: 'Final Year · CSE',
    description:
      'Core coursework in Data Structures, Algorithms, DBMS, Operating Systems, Software Engineering, Computer Graphics, and Machine Learning.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC), Science',
    institution: 'Niamatpur Govt. College',
    boardOrLocation: 'Rajshahi Board',
    period: '2021',
    metricLabel: 'Stream',
    metricValue: 'Science',
    description: 'Completed Higher Secondary Science stream under the Rajshahi Education Board.',
  },
  {
    degree: 'Secondary School Certificate (SSC), Science',
    institution: 'Niamatpur Govt. Model High School',
    boardOrLocation: 'Rajshahi Board',
    period: '2019',
    metricLabel: 'Stream',
    metricValue: 'Science',
    description: 'Completed Secondary Science foundation under the Rajshahi Education Board.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Career Essentials in Generative AI by Microsoft and LinkedIn',
    issuer: 'Microsoft & LinkedIn Learning',
    focus: 'Microsoft Copilot, Generative AI & Responsible AI',
    year: 'Jul 2026',
    credentialId: 'a811fd0b...0dee8',
    credentialUrl:
      '/assets/certificates/career-essentials-generative-ai.pdf',
    credentialType: 'pdf',
  },
  {
    title: 'Fundamentals of Agents',
    issuer: 'Hugging Face Agents Course',
    focus: 'Unit 1: Foundations of Agents & Tool-Use Workflows',
    year: 'Jul 2026',
    credentialUrl: '/assets/certificates/fundamentals-of-agents.webp',
    credentialType: 'image',
  },
  {
    title: 'AI+ Prompt Engineer™ Level 1',
    issuer: 'AI CERTs™',
    focus: 'Structured Prompt Design & Model Evaluation',
    year: 'Jul 2026',
    credentialId: '3d82110e03f5',
    credentialUrl: '/assets/certificates/prompt-engineer-level1.jpg',
    credentialType: 'image',
  },
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'Amazon Web Services (AWS) Academy',
    focus: 'Cloud Architecture, Compute, Storage & Security',
    year: '2025',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    iconKey: 'code',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'C++'],
    detailedItems: [
      { name: 'JavaScript', level: 'Intermediate', context: 'Web apps and the dengue site' },
      { name: 'TypeScript', level: 'Intermediate', context: 'ThreadFlow, TechPulse and this portfolio' },
      { name: 'Python', level: 'Intermediate', context: 'Dengue machine learning study' },
      { name: 'SQL', level: 'Intermediate', context: 'PostgreSQL queries and transactions' },
      { name: 'C++', level: 'Intermediate', context: 'Programming contests and OpenGL coursework' },
    ],
  },
  {
    category: 'Web & Frontend',
    iconKey: 'layout',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'],
    detailedItems: [
      { name: 'React', level: 'Intermediate', context: 'Components, hooks and state' },
      { name: 'HTML5', level: 'Intermediate', context: 'Semantic, accessible markup' },
      { name: 'CSS3', level: 'Intermediate', context: 'Grid, Flexbox and custom properties' },
      { name: 'Tailwind CSS', level: 'Intermediate', context: 'Responsive layouts and themes' },
    ],
  },
  {
    category: 'Backend & Database',
    iconKey: 'database',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'PostgreSQL', 'MySQL'],
    detailedItems: [
      { name: 'Node.js', level: 'Intermediate', context: 'Server code for both full-stack projects' },
      { name: 'Express.js', level: 'Intermediate', context: 'Routes, middleware and error handling' },
      { name: 'REST APIs', level: 'Intermediate', context: 'JSON APIs with validation' },
      { name: 'JWT', level: 'Intermediate', context: 'Login sessions and role checks' },
      { name: 'PostgreSQL', level: 'Intermediate', context: 'Table design, joins and transactions' },
      { name: 'MySQL', level: 'Intermediate', context: 'University database course (DBMS)' },
    ],
  },
  {
    category: 'Machine Learning & Tools',
    iconKey: 'wrench',
    items: ['scikit-learn', 'pandas', 'NumPy', 'Git', 'GitHub', 'Vercel'],
    detailedItems: [
      { name: 'scikit-learn', level: 'Intermediate', context: 'Model training and evaluation' },
      { name: 'pandas', level: 'Intermediate', context: 'Cleaning survey data' },
      { name: 'NumPy', level: 'Intermediate', context: 'Numerical work in Python' },
      { name: 'Git', level: 'Intermediate', context: 'Branches, commits and pull requests' },
      { name: 'GitHub', level: 'Intermediate', context: 'Repositories and documentation' },
      { name: 'Vercel', level: 'Intermediate', context: 'Hosting for all live projects' },
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Active Member',
    organization: 'DIU Computer & Programming Club (DIU CPC)',
    detail:
      'Collaborating with peers across algorithmic training, software engineering workshops, and tech events.',
    year: '2023 — Present',
  },
];

export const SPOKEN_LANGUAGES = [
  { language: 'Bangla', proficiency: 'Native' },
  { language: 'English', proficiency: 'Professional' },
  { language: 'Hindi', proficiency: 'Conversational' },
];
