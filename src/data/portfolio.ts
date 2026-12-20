/**
 * Central portfolio data — generated from Amjath_AKM's resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Abdul Kareem Mohamed Amjath',
  displayName: 'MOHAMED AMJATH',
  firstName: 'AMJATH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A AMJATH ORIGINAL',
  role: 'Full-Stack Developer',
  tagline: ['Full-Stack Developer', 'Python', 'AI / ML'],
  intro:
    'An Information Technology student (GPA 4.3) and Full-Stack Developer from Sri Lanka, building practical software solutions, student management systems, and IoT-based applications. Skilled in Python, JavaScript, Java, React, Node.js, Flutter, PHP, MySQL, and Firebase, with a passion for web development, AI/ML, and technology entrepreneurship. Director at QELVORANT Global.',
  location: 'Batticaloa,Eravur,Srilanka',
  email: 'amjathakm99@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/akm-amjath-2592922b6',
    github: 'https://github.com/amjathakm-01',
  },
  resumePdf: '/assets/Amjath_AKM_Resume.pdf',
  portrait: {
    src: '/assets/myimage.jpg',
    srcSet: '/assets/myimage.jpg',
    alt: 'Portrait of Amjath_AKM',
  },
  interests: ['Full-Stack Web Development', 'Artificial Intelligence & ML', 'Internet of Things (IoT)', 'Technology Entrepreneurship'],
};

export const education = [
  {
    school: 'ICST University',
    place: 'Punani, Sri Lanka',
    degree: 'Higher Diploma in Information Technology (HDIT)',
    period: '2024 – 2027 (Ongoing)',
    score: 'GPA 4.3',
  },
  {
    school: 'ICST University',
    place: 'Punani, Sri Lanka',
    degree: 'Certificate in Business & Information Technology (CBIT)',
    period: '2025',
    score: 'Completed',
  },
  {
    school: 'ESOFT Metro Campus',
    place: 'Sri Lanka',
    degree: 'Diploma in Information Technology',
    period: '2024',
    score: 'Completed',
  },
  {
    school: 'BT/BC/Rahumaniya Maha Vidyalayam',
    place: 'Eravur, Sri Lanka',
    degree: 'GCE O/L & GCE A/L',
    period: '2019 – 2023',
    score: 'Completed',
  },
];

export const experience = [
  {
    company: 'Family and Friends Center (FFC)',
    role: 'IT Instructor',
    place: 'Sri Lanka',
    period: 'July 2026 – Present',
    points: [
      'Teaching Practical IT, ICT classes for school students, and beginner programming.',
      'Preparing beginner-friendly learning materials and conducting practical computer classes.',
      'Leading Future Coders Bootcamp (ages 12–17) covering Python, SQL, HTML/CSS, AI, and Cyber Security.',
    ],
  },
  {
    company: 'QELVORANT Global',
    role: 'Director',
    place: 'Sri Lanka',
    period: 'Present',
    points: [
      'Co-founded startup focused on technology-driven business opportunities and digital solutions.',
      'Driving technology innovation, business development, team collaboration, and startup growth.',
    ],
  },
  {
    company: 'Tech Codes',
    role: 'Software Development Intern',
    place: 'Sri Lanka',
    period: '8 Months',
    points: [
      'Gained practical software development experience working with modern development technologies and tools.',
      'Improved programming and problem-solving skills across real-world software tasks.',
    ],
  },
  {
    company: 'CodeClub Sri Lanka / STEMUP',
    role: 'Volunteer',
    place: 'Batticaloa District, Sri Lanka',
    period: 'Ongoing',
    points: [
      'Supporting technology education initiatives and encouraging young learners to explore programming.',
      'Volunteered with STEMUP Design Team 2026 and SYU Social Youth Union as a teaching volunteer.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'ffc-sms',
    title: 'FFC Student Management System',
    year: '2026',
    genre: 'Full-Stack • EdTech • Database',
    logline: 'A software solution designed to manage student information and administrative activities at Family and Friends Center.',
    stack: ['Python', 'JavaScript', 'MySQL', 'HTML/CSS'],
    build: [
      'Designed and built a centralized student management system to handle student records, enrollment, and administrative workflows at Family and Friends Center (FFC).',
      'Structured relational database tables for reliable student tracking, attendance, and course management.',
    ],
    features: [
      'Student records & enrollment management',
      'Administrative workflow automation',
      'Relational database integration',
      'Clean, staff-friendly interface',
    ],
    metrics: [
      { value: 'FFC', label: 'built for Family & Friends Center' },
      { value: 'Full-Stack', label: 'web & database' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'smart-poultry-iot',
    title: 'Smart Poultry Farm Automation',
    year: '2026',
    genre: 'IoT • Hardware • Automation',
    logline: 'An IoT-based system automating poultry farm operations with real-time environmental monitoring and mobile control.',
    stack: ['ESP32', 'Arduino IDE', 'DHT11', 'IR Water Sensor', 'Blynk'],
    build: [
      'Built an IoT automation system (~85% completed) using ESP32, DHT11 temperature/humidity sensors, and IR water level sensors.',
      'Integrated Blynk mobile control for automated water pump control, feeding schedules, lighting, and manual/automatic switching.',
    ],
    features: [
      'Real-time water level & temperature monitoring',
      'Automated water pump & feeding schedules',
      'Automated lighting control',
      'Manual and automatic operation modes via Blynk',
    ],
    metrics: [
      { value: '~85%', label: 'project completion' },
      { value: 'ESP32', label: 'IoT controller' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'ffc-lms-mobile',
    title: 'FFC LMS Mobile App',
    year: '2026',
    genre: 'Mobile • Flutter • EdTech',
    logline: 'A mobile learning management solution supporting students’ learning activities and educational access.',
    stack: ['Flutter', 'Firebase', 'Dart'],
    build: [
      'Developed a cross-platform mobile Learning Management System (LMS) using Flutter to give FFC students seamless access to learning materials.',
      'Focused on intuitive mobile navigation for beginner and intermediate learners.',
    ],
    features: [
      'Cross-platform mobile LMS',
      'Course & learning material access',
      'Student-friendly interface',
    ],
    metrics: [
      { value: 'Flutter', label: 'cross-platform mobile' },
      { value: 'EdTech', label: 'student learning access' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'aqua-blue-hotel',
    title: 'Aqua Blue Hotel Reservation',
    year: '2025',
    genre: 'Full-Stack • Hospitality • Web',
    logline: 'A hotel reservation management system designed to streamline room bookings and guest management.',
    stack: ['PHP', 'JavaScript', 'MySQL', 'HTML/CSS'],
    build: [
      'Built a web-based hotel reservation system to handle room availability, guest bookings, and reservation records.',
      'Implemented database-backed booking workflows for reliable reservation management.',
    ],
    features: [
      'Room availability & booking management',
      'Guest reservation tracking',
      'Database-driven backend',
    ],
    metrics: [
      { value: 'Web', label: 'full-stack reservation' },
      { value: 'MySQL', label: 'database backend' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'flow',
  },
  {
    id: 'ffc-website',
    title: 'FFC Official Website',
    year: '2025',
    genre: 'Frontend • Web Design',
    logline: 'A responsive website developed for Family and Friends Center to showcase its courses, activities, and mission.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    build: [
      'Designed and developed the official web presence for Family and Friends Center to present educational programs, courses, and community initiatives.',
      'Built with clean, responsive web technologies for desktop and mobile visitors.',
    ],
    features: [
      'Responsive course & program showcase',
      'Clean institutional information layout',
      'Mobile-friendly navigation',
    ],
    metrics: [
      { value: 'Responsive', label: 'desktop & mobile' },
      { value: 'FFC', label: 'institutional site' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'algouniversity',
    title: 'Tech Fellow',
    org: 'AlgoUniversity',
    detail: 'Selected through competitive national selection — advanced DSA, algorithm optimization, and competitive coding.',
    laurel: 'National Selection',
  },
  {
    id: 'flipkart-grid',
    title: 'Semi-Finalist',
    org: 'Flipkart GRiD 7.0',
    detail: 'Competed among top national engineering talent.',
    laurel: 'Semi-Finalist',
    link: 'https://drive.google.com/file/d/16pXA2hssyJqlYMr27wfi6U4bjKDLvh9f/view?usp=drive_link',
  },
  {
    id: 'branch-topper',
    title: 'AIML Branch Topper',
    org: 'B.Tech AI & ML',
    detail: '9.24 SGPA for the semester.',
    laurel: 'Branch Topper',
  },
  {
    id: 'competitive-coding',
    title: '850+ Problems Solved',
    org: 'LeetCode • GFG • CodeChef',
    detail: 'LeetCode: 350+ DSA problems (peak rating 1442). GFG: 300+ problems (rating 1436). CodeChef: 200+ problems.',
    laurel: 'Competitive Coding',
  },
  {
    id: 'hackerrank',
    title: '5-Star Badges',
    org: 'HackerRank',
    detail: '5-star badges in C, Python, Java, and SQL.',
    laurel: 'Four Languages',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'NPTEL', name: 'Database Management System', link: 'https://drive.google.com/file/d/1MqkJHchXeaGD4S8mzPmEGxEYddAsxAjN/view?usp=drive_link' },
  { issuer: 'NPTEL', name: 'Fundamentals of Artificial Intelligence', link: 'https://drive.google.com/file/d/1GqyUQ-lrE-bHaN457t6fIdssgGG4HMXf/view?usp=drive_link' },
  { issuer: 'NPTEL', name: 'Deep Learning', link: 'https://drive.google.com/file/d/1PWSRP5SQDPzkoTCF3A24eIJoSpTwgsff/view?usp=sharing' },
  { issuer: 'AWS', name: 'AWS Certified AI Practitioner', link: 'https://drive.google.com/file/d/1h8e5p0a9T6f5gBaOP2ROfwWHZfkkspGn/view?usp=drive_link' },
  { issuer: 'AWS', name: 'AWS Academy Graduate – Cloud Foundations', link: 'https://www.credly.com/badges/2d4810f9-3dbe-444d-99b9-61312ea5e7df/public_url' },
  { issuer: 'MongoDB', name: 'MongoDB Certified Associate Developer', link: 'https://www.credly.com/badges/fd3362bd-743a-4c4d-a68e-b1fdc5d46811/public_url' },
  { issuer: 'GitHub', name: 'GitHub Foundations', link: 'https://drive.google.com/file/d/1o0fkCAMRWTg1oMwxlqu6t6wnOpBv66Vq/view?usp=sharing' },
  { issuer: 'Pearson', name: 'IT Specialist – HTML and CSS', link: 'https://www.credly.com/badges/e4a55298-e396-41d8-a032-283aafe9fab7/public_url' },
  { issuer: 'Oracle', name: 'Java Certified Foundations Associate', link: 'https://drive.google.com/file/d/1g-yyceHtLg_k2RWiOIJqH0MMcGlaH90P/view?usp=sharing' },
  { issuer: 'Oracle', name: 'Oracle Certified Foundations Associate – Database', link: 'https://drive.google.com/file/d/10-DzabbcH2vHrI6bAohoT8czKRZMa2kV/view?usp=drive_link' },
  { issuer: 'Cisco', name: 'HTML Essentials', link: 'https://www.credly.com/badges/eb27ca95-3b2a-4948-bef9-0385d1d49055/public_url' },
  { issuer: 'Cisco', name: 'CSS Essentials', link: 'https://www.credly.com/badges/3b37497f-6a61-4889-af3c-ed337a460a0b/public_url' },
  { issuer: 'Cisco', name: 'JavaScript Essentials 1', link: 'https://www.credly.com/badges/9cdd4d55-6ecc-463f-b254-811ccdd0539c/public_url' },
  { issuer: 'Cisco', name: 'JavaScript Essentials 2', link: 'https://www.credly.com/badges/0e1b036e-4318-4c8e-b750-2aca77314442/public_url' },
  { issuer: 'Cisco', name: 'Python Essentials 1', link: 'https://www.credly.com/badges/0e21e3eb-d8ef-4770-95d7-dcbd6f8696b1/public_url' },
  { issuer: 'Udemy', name: 'Microsoft Azure Hands-On Training (AZ-900, AZ-104, AZ-305)', link: 'https://drive.google.com/file/d/1KrXClhY0nJ3Acxs7DioNf4Q1rpaMvgPT/view?usp=sharing' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Python is the primary language',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'JavaScript', mono: 'Js', note: 'Secondary' },
      { name: 'Java', mono: 'Jv' },
      { name: 'Go', mono: 'Go' },
      { name: 'HTML5', mono: 'H5' },
      { name: 'CSS3', mono: 'C3' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & responsive web design',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'Angular', mono: 'Ng' },
      { name: 'HTML & CSS', mono: 'Hc' },
      { name: 'Responsive Web Design', mono: 'Rw' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic & APIs',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'PHP', mono: 'Ph' },
      { name: 'Python', mono: 'Py' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & cloud databases',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'Firebase', mono: 'Fb' },
      { name: 'Supabase', mono: 'Sb' },
    ],
  },
  {
    id: 'mobile-iot',
    title: 'Mobile & IoT',
    subtitle: 'Flutter & hardware automation',
    skills: [
      { name: 'Flutter', mono: 'Fl' },
      { name: 'ESP32', mono: 'Es' },
      { name: 'Arduino IDE', mono: 'Ar' },
      { name: 'Blynk', mono: 'Bl' },
      { name: 'Arduino IoT Cloud', mono: 'Io' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Development & design workflow',
    skills: [
      { name: 'Git & GitHub', mono: 'Gt' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'XAMPP', mono: 'Xm' },
      { name: 'Figma', mono: 'Fg' },
      { name: 'Canva', mono: 'Cv' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'Full-Stack Web Dev', mono: 'Fs' },
      { name: 'Artificial Intelligence & ML', mono: 'Ai' },
      { name: 'Internet of Things (IoT)', mono: 'Io' },
      { name: 'Cyber Security', mono: 'Cs' },
      { name: 'Tech Entrepreneurship', mono: 'Te' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['FFC Student Management System', 'Future Coders Bootcamp'],
  JavaScript: ['FFC Website', 'Aqua Blue Hotel Reservation'],
  'React.js': ['Portfolio Series', 'Full-Stack Web Dev'],
  'Node.js': ['Full-Stack Web Development'],
  PHP: ['Aqua Blue Hotel Reservation'],
  MySQL: ['FFC Student Management System', 'Aqua Blue Hotel Reservation'],
  Flutter: ['FFC LMS Mobile App'],
  Firebase: ['FFC LMS Mobile App'],
  ESP32: ['Smart Poultry Farm Automation'],
  'Arduino IDE': ['Smart Poultry Farm Automation'],
  Blynk: ['Smart Poultry Farm Automation'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2019 – 2023',
    synopsis: 'School years at BT/BC/Rahumaniya Maha Vidyalayam, Eravur — GCE O/L & GCE A/L.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'Completed GCE O/L & GCE A/L at BT/BC/Rahumaniya Maha Vidyalayam, Eravur.',
        tags: ['GCE O/L', 'GCE A/L'],
        runtime: '2019 – 2023',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Information Technology',
    period: '2024 – 2027',
    synopsis: 'Higher Diploma in Information Technology (HDIT) at ICST University, alongside ESOFT Diploma & CBIT.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The University Arc',
        description: 'Higher Diploma in Information Technology (HDIT) at ICST University — maintaining a 4.3 GPA.',
        tags: ['HDIT', 'ICST University', 'GPA 4.3'],
        runtime: '2024 – 2027',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'IT & Business Foundations',
        description: 'Completed Diploma in Information Technology at ESOFT Metro Campus (2024) and Certificate in Business & IT (CBIT) at ICST University (2025).',
        tags: ['ESOFT', 'CBIT', 'IT & Business'],
        runtime: '2024 – 2025',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Teaching & Experience',
    period: '2025 – Present',
    synopsis: 'Software Development Intern at Tech Codes, IT Instructor at Family and Friends Center (FFC), and community volunteering.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Intern',
        description: '8-month Software Development Internship at Tech Codes — building practical software and sharpening problem-solving skills.',
        tags: ['Tech Codes', 'Software Dev'],
        runtime: '8 Months',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Instructor',
        description: 'IT Instructor at Family and Friends Center (FFC), teaching Practical IT, ICT, and leading Future Coders Bootcamp.',
        tags: ['FFC', 'IT Instructor', 'Python', 'Web Dev'],
        runtime: 'July 2026 – Present',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'Community & Volunteering',
        description: 'Volunteer with CodeClub Sri Lanka / STEMUP (Batticaloa District), STEMUP Design Team 2026, and SYU Social Youth Union.',
        tags: ['CodeClub', 'STEMUP', 'Volunteering'],
        runtime: 'Ongoing',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: '2025 – 2027',
    synopsis: 'Practical software solutions, mobile apps, and IoT automation systems.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The EdTech Builder',
        description: 'Built the FFC Student Management System, FFC Official Website, and FFC LMS Mobile App (Flutter).',
        tags: ['Python', 'Flutter', 'MySQL'],
        runtime: '2025 – 2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The IoT & Web Architect',
        description: 'Smart Poultry Farm Automation System (ESP32, DHT11, Blynk — ~85% complete) and Aqua Blue Hotel Reservation System.',
        tags: ['ESP32', 'IoT', 'PHP', 'MySQL'],
        runtime: '2025 – 2026',
        palette: amber,
      },
    ],
  },
  {
    number: 5,
    title: "Leadership & What's Next",
    period: 'Now streaming',
    synopsis: 'Serving as Director at QELVORANT Global while exploring AI/ML, IoT, and scalable software.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'QELVORANT Global',
        description: 'Director at QELVORANT Global — exploring technology-driven business opportunities, digital solutions, and AI/ML.',
        tags: ['Leadership', 'Entrepreneurship', 'AI / ML'],
        runtime: 'Present',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'Python', detail: 'Primary language for backend, AI/ML & teaching', palette: amber },
  { label: 'IoT Original', title: 'Smart Poultry Farm', detail: 'ESP32, DHT11, IR Water Sensor & Blynk (~85%)', palette: crimson },
  { label: 'Leadership', title: 'QELVORANT Global', detail: 'Director • Tech Entrepreneurship', palette: ocean },
  { label: 'Teaching', title: 'IT Instructor at FFC', detail: 'Practical IT & Future Coders Bootcamp', palette: violet },
  { label: 'Academic', title: 'GPA 4.3', detail: 'HDIT at ICST University (2024–2027)', palette: jade },
  { label: 'EdTech Software', title: 'FFC Student System', detail: 'Student management & database workflows', palette: amber },
  { label: 'Mobile App', title: 'FFC LMS Mobile', detail: 'Cross-platform learning app in Flutter', palette: crimson },
  { label: 'Experience', title: 'Tech Codes Intern', detail: '8-month Software Development Internship', palette: ocean },
  { label: 'Community', title: 'CodeClub / STEMUP', detail: 'Volunteer in Batticaloa District', palette: jade },
  { label: 'Current focus', title: 'AI / ML & IoT', detail: 'Building scalable software & smart systems', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'HDIT · IT',
    lines: ['ICST University, Sri Lanka', '2024 – 2027 (Ongoing)'],
    chips: ['GPA 4.3'],
  },
  {
    kicker: 'Skills',
    title: 'Python first.',
    lines: ['JavaScript, Java, Go · React.js, Angular, Node.js, PHP', 'MySQL, MongoDB, Firebase, Supabase · Flutter & ESP32'],
    chips: ['Python', 'JavaScript', 'React.js', 'Node.js', 'Flutter', 'MySQL'],
  },
  {
    kicker: 'Experience',
    title: 'Builder & Instructor',
    lines: ['IT Instructor · Family and Friends Center (FFC) · July 2026 – Present', 'Software Development Intern · Tech Codes · 8 Months', 'Volunteer · CodeClub Sri Lanka / STEMUP'],
  },
  {
    kicker: 'Projects',
    title: 'Featured Originals',
    lines: ['FFC Student Management System & Official Website', 'Smart Poultry Farm Automation (ESP32, Blynk)', 'FFC LMS Mobile App (Flutter) & Aqua Blue Hotel System'],
  },
  {
    kicker: 'Leadership',
    title: 'QELVORANT Global',
    lines: ['Director · Technology-driven startup', 'Innovation · Digital Solutions · Business Development'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['Full-Stack Web Dev · AI & ML · IoT · Cyber Security'],
  },
];

export type ProfileId = 'amjath' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'amjath',
    name: 'Amjath_AKM',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
