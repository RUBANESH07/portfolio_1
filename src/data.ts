export const EMAIL = 'rubaneshr@gmail.com';
export const GITHUB = 'https://github.com/RUBANESH07';
export const LINKEDIN = 'https://www.linkedin.com/in/rubanesh-m-389572268';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface IconItem {
  name: string;
  icon: string; // Material Symbols name
  color: string; // tailwind text color class
}

export const coreStack: IconItem[] = [
  { name: 'Python', icon: 'terminal', color: 'text-primary-container' },
  { name: 'TensorFlow', icon: 'model_training', color: 'text-primary' },
  { name: 'PyTorch', icon: 'local_fire_department', color: 'text-primary-container' },
  { name: 'AWS', icon: 'cloud', color: 'text-secondary' },
  { name: 'React', icon: 'deployed_code', color: 'text-tertiary' },
];

export const skillCategories = [
  'Languages & Data',
  'AI / ML',
  'Generative AI',
  'AWS Cloud',
  'Web & Backend',
  'Tools & Deploy',
] as const;

export type SkillCategory = (typeof skillCategories)[number];

export interface Skill extends IconItem {
  category: SkillCategory;
}

export const skills: Skill[] = [
  // Languages & Data
  { name: 'Python', icon: 'code', color: 'text-primary-container', category: 'Languages & Data' },
  { name: 'SQL', icon: 'database', color: 'text-tertiary', category: 'Languages & Data' },
  { name: 'PHP', icon: 'php', color: 'text-primary', category: 'Languages & Data' },
  // AI / ML
  { name: 'Machine Learning', icon: 'psychology', color: 'text-primary-container', category: 'AI / ML' },
  { name: 'Deep Learning', icon: 'hub', color: 'text-primary', category: 'AI / ML' },
  { name: 'Computer Vision', icon: 'visibility', color: 'text-primary-container', category: 'AI / ML' },
  { name: 'NLP', icon: 'translate', color: 'text-tertiary', category: 'AI / ML' },
  { name: 'PyTorch', icon: 'local_fire_department', color: 'text-primary-container', category: 'AI / ML' },
  { name: 'TensorFlow', icon: 'network_node', color: 'text-primary', category: 'AI / ML' },
  // Generative AI
  { name: 'LLM APIs', icon: 'smart_toy', color: 'text-primary-container', category: 'Generative AI' },
  { name: 'RAG', icon: 'manage_search', color: 'text-primary', category: 'Generative AI' },
  { name: 'MCP', icon: 'cable', color: 'text-tertiary', category: 'Generative AI' },
  // AWS Cloud
  { name: 'SageMaker', icon: 'model_training', color: 'text-secondary', category: 'AWS Cloud' },
  { name: 'Lambda', icon: 'functions', color: 'text-secondary', category: 'AWS Cloud' },
  { name: 'EC2', icon: 'dns', color: 'text-secondary', category: 'AWS Cloud' },
  { name: 'EventBridge', icon: 'bolt', color: 'text-secondary', category: 'AWS Cloud' },
  // Web & Backend
  { name: 'React', icon: 'dynamic_form', color: 'text-tertiary', category: 'Web & Backend' },
  { name: 'Django', icon: 'language', color: 'text-primary-container', category: 'Web & Backend' },
  { name: 'Flask', icon: 'science', color: 'text-primary', category: 'Web & Backend' },
  { name: 'Laravel', icon: 'web', color: 'text-primary-container', category: 'Web & Backend' },
  { name: 'REST APIs', icon: 'api', color: 'text-tertiary', category: 'Web & Backend' },
  // Tools & Deploy
  { name: 'Git', icon: 'fork_right', color: 'text-primary-container', category: 'Tools & Deploy' },
  { name: 'Docker', icon: 'inventory_2', color: 'text-tertiary-container', category: 'Tools & Deploy' },
  { name: 'Vercel', icon: 'rocket_launch', color: 'text-on-surface', category: 'Tools & Deploy' },
  { name: 'Netlify', icon: 'cloud_upload', color: 'text-tertiary', category: 'Tools & Deploy' },
];

export interface Project {
  badge: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  /** GitHub repository URL, e.g. 'https://github.com/you/repo'. Leave '' until you have it. */
  github: string;
  /** Live site / demo URL, e.g. 'https://my-project.vercel.app'. Leave '' until you have it. */
  site: string;
}

const img = (id: string) => `https://lh3.googleusercontent.com/aida-public/${id}`;

export const projects: Project[] = [
  {
    badge: 'Commercial AI Product',
    title: 'AI-Powered Hairstyle Recommendation System',
    description:
      'Personalized hairstyle suggestions utilizing deep computer vision feature extraction & facial geometry.',
    tags: ['PyTorch', 'OpenCV', 'FastAPI'],
    image: img(
      'AB6AXuAuXtGzMZ6sMlHbfRv1XlhqbfOSmCtHOZ71_ctbJz6_RdmYj8uviR0oBVDxgTT7raXp_0qb_hCwH6kn1oRGj3-Vpdmb00CE_ojTkz_Hxx6eMWdMgayz9GxpJfGvpw8DTsDOqt8K5jyVxWlaOwz_hTHjlue88u3iAPzN93bEU9wVzbTjzj4uF8jx6Zj9Le-vqHXWAup8TK5u3V6KI6pJppwMRqiyKm6FKR5j5Xa4SQ',
    ),
    alt: 'Hairstyle recommendation interface with facial scanning landmarks',
    github: '',
    site: 'https://hairstyle-ai-eight.vercel.app/',
  },
  {
    badge: 'Personal AI Project',
    title: 'AI Voice Assistant – Android APK',
    description:
      'Smart mobile voice assistant with natural language understanding and zero-latency local speech synthesis.',
    tags: ['Whisper', 'Transformers', 'Android'],
    image: img(
      'AB6AXuDI3jFxHLmIAnMLM99Xwg21CNN6r4zXWaK4Edn53ye2vegbypYazmUsz2f28QxRz2xu5eRUlS6OUmX8NFZY6WktslCMFdQd5j1ts8XBIkovu-zCA4zbBoplXrC7HmFLc3Qs6_vnfSsQ33L4uI_RYkzyHyf38lWD4E1yOi0gcVS_ixMVT7g0W7o8g4qqt97-vz2DfjPK98YD_vwVAcjnpoFTSdsHpODEpkoPqsJzaA',
    ),
    alt: 'Smartphone showing an AI voice assistant interface',
    github: '',
    site: '',
  },
  {
    badge: 'Personal AI Project',
    title: 'Personal Finance Tracking Application',
    description:
      'Cross-platform analytics application to track expenses, set adaptive budgets, and forecast cashflow.',
    tags: ['React Native', 'Node.js', 'TimescaleDB'],
    image: img(
      'AB6AXuBexybmCCcCw9U7cCt77fm7cSRxWtPca1KvHoq3yfG0h-ny9MIJTFUHUHF2SmgMOiUKLzvzi4Tbt2CYjRWXNXLSRT_NJ-gAUyqDtQzg6hOetIT4Hzy8ETjhsYrFD1kpypJN3JKDXSwJS8_1bvyGbmdN330nDONYhye2LqY2xEQR7Wpvzd8Y33n58x_iWmc5G-j138uHcRDrH2nu91yYmdjonM60fQmln47Fkv9b1w',
    ),
    alt: 'Dark fintech analytics dashboard on a laptop',
    github: '',
    site: '',
  },
  {
    badge: 'Personal AI Project',
    title: 'Hand Gesture-Based Video Controller',
    description:
      'Touch-free media playback controller using real-time hand landmark classification via MediaPipe.',
    tags: ['MediaPipe', 'Python', 'OpenCV'],
    image: img(
      'AB6AXuAUwJuugAPWzN_C05WAQqG2Lc32N90ObVg81E7bSxYv6wVBvZwtF7Sbh6kPMqryr-fhxwWl549DlSdJzTuVZErRpHmBWmmhkWYGXBDyyArRPcDB9sTBXkqyO_Z1giKheCVWVfiFVmWounMA_zEp9fhVfMDL1tkY1tQUzNKHJfErBmtEkR8lOdRHS9sGwtSh3J30KHP4tt2pLrtdkXD8gC5Hm6YtN4o6fk5Lepttow',
    ),
    alt: 'Hand with real-time skeleton tracking nodes',
    github: '',
    site: '',
  },
  {
    badge: 'Personal AI Project',
    title: 'Bone Cancer Detection Using Deep Learning',
    description:
      'High-precision convolutional neural network detecting osteosarcoma lesions with 96.8% validation accuracy.',
    tags: ['ResNet-50', 'PyTorch', 'Medical AI'],
    image: img(
      'AB6AXuDl7SXWYpZcAiYRJtWIC29NaKQIVgX1bLUFGmqEsMmHiGFlGcV8cEnw4gPKSwK8qKwoWfwTLPAZOwNdhftcHb4mWCzbHex44x13toz6KehT5jVPccrkcf54EZ_Fu_01l6s2z6jGyr_9yOB3VSw_6Y3QAbyn7Xp9_zSVeGOhR5nvB1QxD_dm5-mvpm_DY97_HHjF1nrFNQIdA2R3J7TVI4h7VieBSj1Cgyssp_SsiA',
    ),
    alt: 'X-ray scan with deep learning anomaly boxes',
    github: '',
    site: '',
  },
];
