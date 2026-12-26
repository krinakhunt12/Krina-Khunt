import type { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Luxeva",
    description: "Luxeva is a premium fashion e-commerce platform built with React and Node.js, offering a seamless shopping experience with advanced features like product filtering, wishlist management, and secure payments.",
    image: "/Projects/luxeva.webp",
    tech: ["React.js", "TypeScript", "Tailwind", "Node.js", "MongoDB"],
    category: "fullstack",
    liveUrl: "https://luxeva.vercel.app",
    githubUrl: "https://github.com/krinakhunt12/Luxeva.git"
  },
  {
    id: 2,
    title: "GrandDine Restaurant",
    description: "GrandDine Restaurant Website is a modern, responsive restaurant web application showcasing menus, categories, and a premium dining experience with a clean UI and smooth user interactions.",
    image: "/Projects/granddine.webp",
    tech: ["Tailwind CSS", "Framer Motion", "React"],
    category: "frontend",
    liveUrl: "https://grand-dine-restaurant.vercel.app/",
    githubUrl: "https://github.com/krinakhunt12/GrandDine_Restaurant.git"
  },
  {
    id: 3,
    title: "Aurelia Luxe",
    description: "A modern fashion e-commerce platform with a premium UI/UX, built with React and Tailwind CSS, featuring advanced filtering and smooth user interactions.",
    image: "/Projects/aurelia-luxe.webp",
    tech: ["React.js", "TypeScript", "Tailwind"],
    category: "frontend",
    liveUrl: "https://aurelia-luxe.netlify.app/",
    githubUrl: "https://github.com/krinakhunt12/Aurelia-Luxe.git"
  },
  {
    id: 4,
    title: "PDF Merge Tools",
    description: "PDF Merge Tools is a free, easy-to-use online tool that helps you merge multiple PDF files into a single PDF document with just a few clicks. It is a secure, fast, and reliable platform for merging PDFs without compromising your file quality or data privacy.",
    image: "/Projects/pdf-merge.webp",
    tech: ["React.js", "TypeScript", "Tailwind", "Python"],
    category: "fullstack",
    liveUrl: "https://pdf-merge-livid.vercel.app/",
    githubUrl: "https://github.com/krinakhunt12"
  },
  {
    id: 5,
    title: "SecureScan",
    description: "SecureScan is an AI-powered code analysis platform that evaluates comments and documentation for clarity, accuracy, and completeness. It helps developers maintain high-quality, well-documented codebases by providing intelligent suggestions, improving readability, and enforcing best documentation practices across teams.",
    image: "/Projects/secure-scan.webp",
    tech: ["React.js", "TypeScript", "Tailwind", "Python"],
    category: "fullstack",
    liveUrl: "https://secure-scan-nine.vercel.app/",
    githubUrl: "https://github.com/krinakhunt12/Secure-Scan"
  },
  {
    id: 6,
    title: "Diabetic Prediction System",
    description: "A machine learning–based system that predicts diabetic patient outcomes using advanced data analysis and predictive modeling techniques.",
    image: "/Projects/diabetic-prediction.jpg",
    tech: ["Numpy", "Matplotlib", "Seaborn", "Python", "Scikit-learn", "Panda", "Jupyter Notebook"],
    category: "ml",
    liveUrl: "https://github.com/krinakhunt12/Healthcare-Prediction-on-Diabetic-Patients.git",
    githubUrl: "https://github.com/krinakhunt12/Healthcare-Prediction-on-Diabetic-Patients.git"
  },
  {
    id: 7,
    title: "Medibot Chatbot",
    description: "An AI-powered medical chatbot that provides healthcare assistance, symptom analysis, and accurate medical information through natural language processing.",
    image: "/Projects/medibot.jpg",
    tech: ["Scikit-Learn", "PyTorch", "Spacy", "Python"],
    category: "fullstack",
    liveUrl: "https://github.com/krinakhunt12/Medibot_Project.git",
    githubUrl: "https://github.com/krinakhunt12/Medibot_Project.git"
  },
  {
    id: 8,
    title: "LeafGuard",
    description: "LeafGuard is a smart plant disease detection system that uses deep learning to identify plant diseases from leaf images. It helps farmers identify issues quickly and accurately, providing them with timely insights to protect their crops.",
    image: "/Projects/leafguard.jpg",
    tech: ["Python", "TensorFlow", "Keras", "OpenCV", "React.js", "TypeScript", "Tailwind CSS"],
    category: "ml",
    liveUrl: "https://github.com/krinakhunt12/LeafGuard.git",
    githubUrl: "https://github.com/krinakhunt12/LeafGuard.git"
  },
  {
    id: 9,
    title: "Nova Converter",
    description: "Nova Converter is a premium, privacy-first file and data conversion suite. Built with a React (TypeScript) frontend and a FastAPI (Python) backend, it processes all document conversions—including Markdown-to-PDF, PDF-to-Markdown, image transformations, and an intelligent dynamic JSON ↔ CSV translator—securely in-memory with custom filename preview prompts.",
    image: "/Projects/converter.webp",
    tech: ["React.js", "TypeScript", "Tailwind", "FastAPI", "Python", "Pandas"],
    category: "fullstack",
    liveUrl: "https://document-converter-pi.vercel.app",
    githubUrl: "https://github.com/krinakhunt12/Document-Converter.git"
  },
  {
    id: 10,
    title: "Sukhayu Clinic",
    description: "Sukhayu Clinic is a modern, responsive frontend design for a multi-specialty healthcare clinic in Ahmedabad. It showcases eight medical departments, doctor profiles, an appointment booking interface, health camps, patient resources, and a health blog—crafted with Next.js and Tailwind CSS with a clean, accessible, SEO-friendly layout.",
    image: "/Projects/sukhayu.webp",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "frontend",
    liveUrl: "https://sukhayu-clinic.vercel.app/",
    githubUrl: "https://github.com/krinakhunt12"
  },
];

// Source: public/Krina-Khunt-CV.pdf
export const EXPERIENCE = [
  {
    role: 'Full Stack Developer',
    company: 'Codesmiths Technologies',
    period: 'Jun 2025 – Present',
    desc: 'Building full-stack MERN applications: REST APIs, database work and responsive interfaces, shipped through code review and agile workflows.',
  },
  {
    role: 'Full Stack Intern',
    company: 'Codesmiths Technologies',
    period: 'Feb – May 2025',
    desc: 'Built accessible UI components, wrote REST APIs and connected frontends to backend services.',
  },
];

export const EDUCATION = [
  { title: 'B.Tech, Information Technology', place: 'Silver Oak University', period: '2022 – 2026', score: 'CPI 9.65' },
  { title: 'Higher Secondary Certificate', place: 'Sardar Patel Kelavani Mandal, Jetpur', period: '2020 – 2022', score: '79.38%' },
];

export const CERTIFICATIONS = [
  'AI & Data Analytics — AICTE, Shell, Edunet',
  'AI: Transformative Learning — TechSaksham (Microsoft, SAP)',
  'NPTEL — Java',
  'NPTEL — Internet of Things',
  'NPTEL — Design and Analysis of Algorithms',
];

// Client work described on the public CV
export const CLIENT_WORK = [
  { name: 'Aksa by iSecurify', kind: 'Cybersecurity platform', desc: 'Responsive dashboards for real-time logs and monitoring, REST API integration and validated forms.', stack: ['React.js', 'Node.js', 'Tailwind CSS', 'Wazuh'] },
  { name: 'Habitat', kind: 'Product for a U.S. law firm', desc: 'Attorney and client management interfaces built from reusable components, under strict linting and type checks.', stack: ['React.js', 'React Router'] },
];

export const SERVICES = [
  {
    num: '01',
    title: 'Frontend Development',
    desc: 'Crafting pixel-perfect, highly interactive UIs using React, TypeScript, and modern styling architectures.',
    iconName: 'FiLayout',
  },
  {
    num: '02',
    title: 'Backend Development',
    desc: 'Building robust, scalable server-side systems and APIs using Node.js, Python, and efficient database designs.',
    iconName: 'FiLayers',
  },
  {
    num: '03',
    title: 'AI & ML Solutions',
    desc: 'Integrating intelligent systems like computer vision and predictive models to solve complex real-world problems.',
    iconName: 'FiCpu',
  },
];

export const METHODOLOGIES = [
  { title: "Agile Development", desc: "Iterative progress and rapid feedback loops to ensure the final product aligns with project goals.", iconName: "FiZap" },
  { title: "Version Control", desc: "Expertise in Git/GitHub for seamless collaboration and codebase integrity.", iconName: "FiGithub" },
  { title: "Cloud Deployment", desc: "Experience in deploying applications on platforms like Vercel, Netlify, and AWS.", iconName: "FiCloud" },
  { title: "UI/UX Design", desc: "A strong eye for design principles, ensuring functionality is paired with aesthetic appeal.", iconName: "FiPenTool" },
  { title: "CI/CD Pipelines", desc: "Implementing automated testing and deployment to maintain high quality.", iconName: "FiActivity" },
  { title: "Clean Code", desc: "Adhering to SOLID principles and writing self-documenting code for long-term health.", iconName: "FiCode" }
];

export const PROCESS_STEPS = [
  { step: "01", title: "Strategy", desc: "Defining goals, user personas, and technical requirements.", iconName: "FiSearch" },
  { step: "02", title: "Design", desc: "Creating wireframes and high-fidelity prototypes.", iconName: "FiLayout" },
  { step: "03", title: "Development", desc: "Writing clean, scalable code using modern tech stacks.", iconName: "FiCode" },
  { step: "04", title: "Deployment", desc: "Rigorous testing followed by seamless cloud launch.", iconName: "FiCheckCircle" }
];

export const ABOUT_STORY = [
  {
    title: "The Beginning",
    desc: "My journey into the digital realm started with a fascination for how things work behind the screen. What began as simple curiosity soon evolved into a passion for building functional and beautiful web experiences."
  },
  {
    title: "The Evolution",
    desc: "As I delved deeper into Full Stack development, I discovered the power of combining logic with aesthetics. Mastering tools like React and Node.js allowed me to bridge the gap between abstract concepts and real-world solutions."
  },
  {
    title: "Current Focus",
    desc: "Today, I focus on integrating Artificial Intelligence into modern web architectures. My work explores how computer vision and machine learning can enhance user experiences and solve complex industrial problems."
  }
];

export const VALUES = [
  { title: "Performance First", desc: "Optimizing every byte to ensure lightning-fast load times and smooth interactions." },
  { title: "Clean Architecture", desc: "Writing modular, testable code that scales with the complexity of the project." },
  { title: "User-Centric", desc: "Focusing on the end-user experience to create intuitive and accessible interfaces." }
];

export const FAQ_ITEMS = [
  { q: "What's your typical project timeline?", a: "Most projects take between 2 to 6 weeks depending on complexity and scope." },
  { q: "Do you offer post-launch support?", a: "Yes, I provide dedicated support and maintenance packages to ensure everything runs smoothly." },
  { q: "Can you work with existing teams?", a: "Absolutely. I'm experienced in integrating with existing dev teams and using collaborative tools." }
];

// Direct questions and answers about the person, shown on /about and read by search and answer engines.
export const PROFILE_FAQ = [
  { q: 'Who is Krina Khunt?', a: 'Krina Khunt is a full stack developer based in Ahmedabad, Gujarat, India, working at Codesmiths Technologies.' },
  { q: 'What technologies does Krina Khunt work with?', a: 'React, Next.js, TypeScript, Node.js, MongoDB and Python, with machine learning and computer vision tools such as TensorFlow and OpenCV.' },
  { q: 'What has Krina Khunt built?', a: 'E-commerce platforms, a clinic website, file conversion tools and machine learning projects, including LeafGuard, which detects plant diseases from leaf images.' },
  { q: 'What did Krina Khunt study?', a: 'A B.Tech in Information Technology at Silver Oak University (2022 to 2026).' },
  { q: 'How can I hire or contact Krina Khunt?', a: 'Use the contact form at krinakhunt.in/contact or email krinakhunt12@gmail.com. Krina is open to opportunities.' },
];

export { BLOG_POSTS } from './data/posts';
