export type ProjectCategory = 'All' | 'Full-Stack' | 'Systems & 3D' | 'Research & ML';
export type ProjectSymbolKind = 'store' | 'workflow' | 'telemetry' | 'research' | 'disk';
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
    'Computer Science & Engineering graduate from Daffodil International University building React, TypeScript, and Node.js applications.',
  aboutExtended:
    'Work includes full-stack web platforms, garment export management systems, Three.js 3D simulations, and symptom-based dengue ML research.',
};

export const HERO_STATS: StatMetric[] = [
  {
    id: 'projects',
    numericTarget: 5,
    decimals: 0,
    suffix: '',
    label: 'Featured Systems',
  },
  {
    id: 'repositories',
    numericTarget: 10,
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
    label: 'Graduated',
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
    previewDomain: 'techpulse.niajulnaim.workers.dev',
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
      'Order prices come from the database, and stock is checked and reduced inside one transaction. Cancelling an order puts its stock back.',
    ],
    challenges: [
      'Stopping two customers from buying the last item at the same time, using a single SQL update that only succeeds when stock is left.',
      'Working out prices on the server instead of trusting the browser, so nobody can change a price before ordering.',
    ],
    liveUrl: 'https://techpulse.niajulnaim.workers.dev',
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
    previewDomain: 'threadflow.niajulnaim.workers.dev',
    previewImage: '/assets/projects/threadflow-preview.png',
    summary:
      'A web app for a garment export factory that follows each buyer order from booking to shipment: production output, quality checks and shipped quantities.',
    problem:
      'Factory teams often track orders, daily sewing output and QC results in separate spreadsheets, so it is hard to see which orders are running late.',
    solution:
      'Built one place where merchandisers book orders, the production team logs daily output and inspections, and everyone sees each order’s stage and which orders are late.',
    architectureNote:
      'React frontend with an Express.js REST API and PostgreSQL. Login uses JWT, and each route checks the user’s role (admin, merchandiser or production) before it runs.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Tailwind CSS'],
    highlights: [
      'Orders, buyers, daily sewing output, quality inspections and shipment, with each order’s stage worked out from its quantities.',
      'Dashboard with the pieces at each step, the orders that need attention and a chart of the pieces sewn each day against the target.',
      'A history on every order: who created it, recorded output, checked or shipped pieces, and when.',
      'A forecast from the sewing pace that marks an order as at risk before it is late.',
      'JWT login with three roles. Each role sees only its own pages, and the server checks it too.',
    ],
    challenges: [
      'Making sure a shipment can never exceed the pieces that passed quality check.',
      'Locking the order row while a shipment or sewing entry is saved, so two people saving at the same moment cannot overwrite each other.',
    ],
    liveUrl: 'https://threadflow.niajulnaim.workers.dev',
    githubUrl: 'https://github.com/Niazul11/threadflow',
    featured: true,
  },
  {
    id: 'file-system',
    index: '03',
    symbol: 'disk',
    title: 'Linux File Manager',
    subtitle: 'File Manager With a Linux Terminal',
    category: 'Systems & 3D',
    year: '2026',
    role: 'Systems & Front-End Developer',
    previewDomain: 'niazul11.github.io',
    previewImage: '/assets/projects/file-system-preview.png',
    summary:
      'A file manager with a Linux terminal above it, in the browser. Every click runs an ordinary Linux command, and the terminal shows which one.',
    problem:
      'A normal file manager hides what happens, and a terminal is hard for beginners. Here both work on the same files at the same time.',
    solution:
      'Wrote the file system and the shell from scratch. The mouse and the keyboard write commands for that shell, so both ways always give the same result.',
    architectureNote:
      'Files are stored as bytes on a simulated 2 MB disk with inodes and a write-ahead journal, which finishes or discards an interrupted change. The disk is kept in the browser.',
    stack: ['TypeScript', 'React', 'Vite'],
    highlights: [
      'Create, open, rename, move, copy and delete with the mouse, the keyboard or the terminal.',
      'About 50 commands, with pipes, redirects, patterns, history and Tab, plus permissions and sudo.',
      'Tests cut the power after every single block write and check that nothing is damaged.',
    ],
    challenges: [
      'Making every change all or nothing: new content goes to free blocks, and the change counts only after the journal has a commit block with a valid checksum.',
      'Putting any file name safely into a command, including names with spaces, quotes or a dash in front.',
    ],
    liveUrl: 'https://niazul11.github.io/file-system-simulator/',
    githubUrl: 'https://github.com/Niazul11/file-system-simulator',
    featured: false,
  },
  {
    id: 'drop-tower',
    index: '04',
    symbol: 'telemetry',
    title: 'Drop-Tower Telemetry Lab',
    subtitle: 'Interactive 3D Physics & Telemetry Simulation',
    category: 'Systems & 3D',
    year: '2026',
    role: 'Front-End & 3D Developer',
    previewDomain: 'drop-tower-niazul.pages.dev',
    previewImage: '/assets/projects/drop-tower-preview.png',
    summary:
      'A 3D drop tower in the browser: choose a height and a planet, watch the capsule fall and brake, and read its speed, height and g-force.',
    problem:
      'Textbooks show free fall and braking as equations on a page, so it is hard to see how speed and g-force change during a real drop.',
    solution:
      'Built a Three.js drop tower that plays back the calculated motion, with live readouts, charts and a comparison between planets.',
    architectureNote:
      'The physics is plain TypeScript, separate from React and Three.js. It works out the whole drop in 20 ms steps, and the 3D view and the charts read the same data.',
    stack: ['React', 'TypeScript', 'Three.js', 'WebGL'],
    highlights: [
      'Four drop heights and four gravity settings: Earth, Moon, Mars and Jupiter.',
      'Speed, height, acceleration and g-force shown during the drop and as charts afterwards.',
      'Tests check the physics formulas for every height and planet.',
    ],
    challenges: [
      'Playing the drop by the clock instead of counting frames, so it takes the same time on a slow and a fast computer.',
      'Getting the g-force right while braking: the seat stops the rider and also carries their weight, so both have to be counted.',
    ],
    liveUrl: 'https://drop-tower-niazul.pages.dev',
    githubUrl: 'https://github.com/Niazul11/drop-tower-telemetry-lab',
    featured: false,
  },
  {
    id: 'dengue-ml',
    index: '05',
    symbol: 'research',
    title: 'Early Dengue Detection',
    subtitle: 'Symptom-Based Machine Learning Research',
    category: 'Research & ML',
    year: '2026',
    role: 'Undergraduate thesis · Co-first author',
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
    description: 'Animated 2D scene of a village market in OpenGL, with day, night, rain and lightning.',
    githubUrl: 'https://github.com/Niazul11/Hut-Bazar-OpenGL',
    updatedAt: '2026',
    stars: 1,
  },
];

export const JOURNEY_TIMELINE: JourneyItem[] = [
  {
    id: 'research-2026',
    period: '2026',
    type: 'research',
    title: 'Undergraduate Thesis (completed)',
    organization: 'Daffodil International University · Dhaka Medical College Hospital',
    summary:
      'Thesis: “Early detection of dengue infection using machine learning”. Interviewed 1,018 patients, published an open dataset and compared five machine learning models.',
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
    period: 'December 2026',
    metricLabel: 'CGPA',
    metricValue: '3.65 / 4.00',
    description:
      'Core coursework in Data Structures, Algorithms, DBMS, Operating Systems, Software Engineering, Computer Graphics, and Machine Learning. Thesis: “Early detection of dengue infection using machine learning”.',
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
      { name: 'Vercel', level: 'Intermediate', context: 'Hosting for live projects and their APIs' },
    ],
  },
];

export const ACHIEVEMENTS: { title: string; organization: string; detail: string; year: string }[] = [];

export const SPOKEN_LANGUAGES = [
  { language: 'Bangla', proficiency: 'Native' },
  { language: 'English', proficiency: 'Professional' },
  { language: 'Hindi', proficiency: 'Conversational' },
];
