export type SectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'certifications'
  | 'achievements'
  | 'resume'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const RESUME_CONFIG = {
  filePath: '/resume/Hruday_Bharadwaj_Gollanapalli_Resume.pdf',
  fileName: 'Hruday_Bharadwaj_Gollanapalli_Resume.pdf',
};

export const PROFILE = {
  name: 'Hruday Bharadwaj Gollanapalli',
  shortName: 'Hruday Bharadwaj',
  monogram: 'HB',
  title: 'Computer Science Engineer | AI & Full-Stack Developer',
  headline: 'Building Intelligent Solutions Through Code, AI & Innovation.',
  heroDescription:
    "I'm a Computer Science and Engineering student specializing in Artificial Intelligence and Autonomous Systems. I enjoy developing intelligent applications, exploring AI technologies, and building software solutions that solve real-world problems.",
  email: 'hrudayg@outlook.com',
  phone: '+91 9989077927',
  phoneHref: 'tel:+919989077927',
  location: 'Andhra Pradesh, India',
  university: 'K L University',
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Autonomous Systems',
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || '',
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || '',
};

export interface AboutStat {
  label: string;
  value: string;
  helper: string;
}

export const ABOUT_STATS: AboutStat[] = [
  { label: 'B.Tech CGPA', value: '8.52', helper: 'K L University' },
  { label: 'Graduation', value: '2027', helper: 'Final-Year B.Tech CSE' },
  { label: 'Published Patent', value: '1', helper: 'Publication No. 21/2026' },
  { label: 'Professional Certifications', value: '2', helper: 'AWS & Microsoft Azure' },
];

export interface AboutFocus {
  title: string;
  description: string;
  iconName: 'layers' | 'brain' | 'cpu' | 'code';
}

export const ABOUT_FOCUS_AREAS: AboutFocus[] = [
  {
    title: 'Full-Stack Software Engineering',
    description:
      'Building end-to-end web platforms with React.js, Next.js, TypeScript, Spring Boot, FastAPI, RESTful APIs, and relational/NoSQL databases.',
    iconName: 'layers',
  },
  {
    title: 'Artificial Intelligence & Computer Vision',
    description:
      'Training YOLO object detection pipelines with Roboflow and integrating LLM APIs to power responsive, intelligent educational and safety tools.',
    iconName: 'brain',
  },
  {
    title: 'Embedded Systems & V2X Communication',
    description:
      'Prototyping smart transportation workflows with ESP32 microcontrollers, sensor integration, and Vehicle-to-Vehicle / Vehicle-to-Everything (V2V/V2X) links.',
    iconName: 'cpu',
  },
  {
    title: 'Problem Solving & Core CS Fundamentals',
    description:
      'Applying structured algorithms, DBMS architecture, secure JWT authentication, and clean modular TypeScript/Java/Python engineering practices.',
    iconName: 'code',
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'purple';
  iconName:
    | 'code'
    | 'layout'
    | 'server'
    | 'database'
    | 'brain'
    | 'cpu'
    | 'wrench';
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for systems, backend services, and AI workflows',
    accent: 'cyan',
    iconName: 'code',
    skills: ['Java', 'C', 'Python', 'JavaScript'],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    subtitle: 'Modern component-driven interfaces and responsive web apps',
    accent: 'purple',
    iconName: 'layout',
    skills: ['React.js', 'Next.js', 'HTML', 'CSS', 'TypeScript'],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    subtitle: 'Scalable API services and token-based security architectures',
    accent: 'cyan',
    iconName: 'server',
    skills: ['Spring Boot', 'FastAPI', 'REST APIs', 'JWT Authentication'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured relational modeling and document data stores',
    accent: 'purple',
    iconName: 'database',
    skills: ['MySQL', 'MongoDB', 'SQL', 'DBMS'],
  },
  {
    id: 'ai-ml',
    title: 'AI and Machine Learning',
    subtitle: 'Computer vision detection models and LLM-powered applications',
    accent: 'cyan',
    iconName: 'brain',
    skills: ['YOLO', 'Roboflow', 'Object Detection', 'AI Integration', 'LLM APIs'],
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems',
    subtitle: 'Connected microcontroller prototypes and vehicular communication',
    accent: 'purple',
    iconName: 'cpu',
    skills: ['ESP32', 'V2V/V2X Communication', 'Sensor Integration', 'Arduino IDE'],
  },
  {
    id: 'tools-platforms',
    title: 'Tools and Platforms',
    subtitle: 'Version control, API verification, IDEs, and cloud ecosystems',
    accent: 'cyan',
    iconName: 'wrench',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'AWS', 'Microsoft Azure'],
  },
];

export type ProjectIllustrationKind = 'v2x' | 'medical' | 'lms';

export interface ProjectItem {
  id: string;
  title: string;
  duration?: string;
  status?: string;
  achievement?: string;
  description: string;
  technologies: string[];
  highlightsTitle: string;
  highlights: string[];
  illustration: ProjectIllustrationKind;
  accent: 'cyan' | 'purple';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-intersection-v2x',
    title: 'Smart Intersection and Navigation System using AI & V2X',
    duration: '2025–2027',
    achievement: 'Published Patent – Publication Number: 21/2026',
    description:
      'An intelligent transportation system designed to improve vehicle coordination, traffic safety, and navigation using artificial intelligence and vehicle-to-everything communication.',
    technologies: [
      'Python',
      'YOLO',
      'Roboflow',
      'ESP32',
      'V2V/V2X Communication',
      'Sensor Integration',
    ],
    highlightsTitle: 'Key Contributions',
    highlights: [
      'Trained a YOLO-based vehicle detection model using Roboflow.',
      'Worked on an intelligent intersection prototype.',
      'Integrated ESP32-based communication and sensor systems.',
      'Developed vehicle coordination workflows.',
      'Explored adaptive lane management, obstacle detection, and collision avoidance.',
    ],
    illustration: 'v2x',
    accent: 'cyan',
  },
  {
    id: 'medical-report-management',
    title: 'Medical Report Management System',
    duration: '2024–2025',
    description:
      'A full-stack medical management application designed to manage patient records, appointments, and laboratory reports.',
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'RESTful APIs'],
    highlightsTitle: 'Key Features',
    highlights: [
      'Patient record management.',
      'Appointment management.',
      'Laboratory report management.',
      'REST API integration.',
      'Role-based authentication.',
      'Database-backed dashboards.',
      'Report visualization.',
    ],
    illustration: 'medical',
    accent: 'purple',
  },
  {
    id: 'ai-student-lms',
    title: 'AI-Powered Student Learning Management System',
    status: 'In Progress',
    description:
      'An AI-powered educational platform designed to improve student learning through personalized and interactive educational experiences.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Python',
      'FastAPI',
      'MongoDB',
      'JWT',
      'LLM APIs',
    ],
    highlightsTitle: 'Key Features',
    highlights: [
      'Responsive frontend interfaces.',
      'Backend REST APIs.',
      'Student profile management.',
      'Learning resource management.',
      'JWT-based authentication.',
      'LLM-powered learning assistance.',
      'Personalized educational interactions.',
    ],
    illustration: 'lms',
    accent: 'cyan',
  },
];

export interface EducationItem {
  institution: string;
  period: string;
  degree: string;
  specialization?: string;
  score: string;
}

export const EDUCATION: EducationItem[] = [
  {
    institution: 'K L University',
    period: '2023–2027',
    degree: 'B.Tech – Computer Science and Engineering',
    specialization: 'Specialization: Artificial Intelligence and Autonomous Systems',
    score: 'CGPA: 8.52',
  },
  {
    institution: 'Sri Srinivasa Graviity Educational Institutions',
    period: '2021–2023',
    degree: 'Intermediate Education',
    score: '71.5%',
  },
  {
    institution: 'Ravindra Bharathi Public School',
    period: '2020–2021',
    degree: 'Secondary Education',
    score: '98.67%',
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  code: string;
  year: string;
  provider: 'aws' | 'azure';
  verificationUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    code: 'CLF-C02',
    year: '2026',
    provider: 'aws',
    verificationUrl: process.env.NEXT_PUBLIC_AWS_CERT_URL?.trim() || undefined,
  },
  {
    title: 'Microsoft Certified Azure AI Engineer Associate',
    issuer: 'Microsoft',
    code: 'AI-102',
    year: '2026',
    provider: 'azure',
    verificationUrl: process.env.NEXT_PUBLIC_AZURE_CERT_URL?.trim() || undefined,
  },
];

export interface AchievementItem {
  title: string;
  detail: string;
  tag: string;
  iconName: 'award' | 'sparkles' | 'users';
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Published Patent – Smart Transportation & Navigation',
    detail:
      'Published patent for an AI-enabled smart transportation and navigation framework.',
    tag: 'Publication Number: 21/2026',
    iconName: 'award',
  },
  {
    title: 'Ideathon AIM 2026',
    detail: 'Participated in Ideathon AIM 2026.',
    tag: 'Innovation Challenge • 2026',
    iconName: 'sparkles',
  },
  {
    title: 'Google DevFest Visakhapatnam',
    detail: 'Attended Google DevFest in Visakhapatnam.',
    tag: 'Developer Community',
    iconName: 'users',
  },
];
