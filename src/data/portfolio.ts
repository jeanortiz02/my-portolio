import type { Education, Experience, Project, SkillGroup } from '../types/portfolio'

export const projects: Project[] = [
  {
    title: 'Teslo Shop',
    wordmark: 'Teslo Shop',
    eyebrow: 'E-Commerce Platform',
    version: 'v2.4 / Production',
    accent: 'emerald',
    description: {
      es: 'E-commerce completo con inventario, pagos vía PayPal, autenticación segura, roles administrativos y panel de control.',
      en: 'Complete e-commerce platform with inventory, PayPal payments, secure authentication, admin roles, and a management dashboard.',
    },
    stack: ['Next.js', 'React', 'PostgreSQL', 'Prisma', 'PayPal', 'Tailwind'],
    demoUrl: 'https://www.youtube.com/watch?v=9rvSCjKEbZk',
    codeUrl: 'https://github.com/jeanortiz02/teslo-shop',
  },
  {
    title: 'UpTask - Project Manager',
    wordmark: 'UpTask',
    eyebrow: 'Management & Tasks',
    version: 'Team Collaboration',
    accent: 'blue',
    description: {
      es: 'Aplicación colaborativa para gestionar proyectos, tareas, estados, permisos de miembros y autenticación basada en JWT.',
      en: 'Collaborative app for managing projects, tasks, statuses, member permissions, and JWT-based authentication.',
    },
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'REST API'],
    demoUrl: 'https://www.youtube.com/watch?v=clFrJqN2L3M',
    codeUrl: 'https://github.com/jeanortiz02/uptask-mern',
  },
  {
    title: 'Quiosco de Pedidos',
    wordmark: 'Quiosco App',
    eyebrow: 'Point of Sale (POS)',
    version: 'Live Order Kitchen',
    accent: 'amber',
    description: {
      es: 'Sistema reactivo de órdenes con pedidos táctiles, vista de cocina sincronizada y control dinámico de inventario.',
      en: 'Reactive ordering system with a touch-friendly flow, synchronized kitchen display, and dynamic inventory control.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'SWR / State'],
    demoUrl: 'https://www.youtube.com/watch?v=42nZ3We3ftU',
    codeUrl: 'https://github.com/jeanortiz02/quiosco-next',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: { es: 'Desarrollo Frontend', en: 'Frontend Development' },
    accent: 'cyan',
    skills: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Zustand', 'React Hook Form', 'Zod'],
  },
  {
    title: { es: 'Backend & APIs', en: 'Backend & APIs' },
    accent: 'emerald',
    skills: [
      'Node.js',
      'Express.js',
      'ASP.NET Core',
      'Entity Framework Core',
      'C#',
      'Prisma ORM',
      'REST APIs',
      'JWT Security',
    ],
  },
  {
    title: { es: 'Bases de Datos', en: 'Databases' },
    accent: 'indigo',
    skills: ['PostgreSQL', 'SQL Server', 'MongoDB', { es: 'Modelado Relacional', en: 'Relational Modeling' }],
  },
  {
    title: { es: 'Herramientas & DevOps', en: 'Tools & DevOps' },
    accent: 'orange',
    skills: ['Git & GitHub', 'Docker', 'Visual Studio', 'VS Code', 'N8N Automation'],
  },
  {
    title: { es: 'UI/UX & Diseño', en: 'UI/UX & Design' },
    accent: 'pink',
    skills: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Design Systems'],
  },
  {
    title: { es: 'Soporte & Infraestructura TI', en: 'IT Support & Infrastructure' },
    accent: 'violet',
    skills: [
      { es: 'Soporte Técnico', en: 'Technical Support' },
      'Troubleshooting',
      { es: 'Redes Informáticas', en: 'Computer Networks' },
      { es: 'Admin de Sistemas', en: 'Systems Administration' },
      'CMS',
    ],
  },
]

export const experiences: Experience[] = [
  {
    role: {
      es: 'Técnico en Soporte Técnico Informático',
      en: 'IT Technical Support Specialist',
    },
    company: 'Instituto de Innovación en Biotecnología e Industria (IIBI)',
    period: { es: 'Oct 2021 — Presente', en: 'Oct 2021 — Present' },
    location: { es: 'Santo Domingo, RD', en: 'Santo Domingo, DR' },
    highlights: {
      es: [
        'Soporte técnico a usuarios, hardware, software, conectividad y sistemas.',
        'Mantenimiento de infraestructura, CMS institucional y continuidad operativa.',
        'Digitalización de procesos, gestión de redes e inventario tecnológico.',
      ],
      en: [
        'Technical support for end users, hardware, software, connectivity, and systems.',
        'Infrastructure maintenance, institutional CMS support, and operational continuity.',
        'Process digitization, network administration, and technology inventory management.',
      ],
    },
  },
  {
    role: {
      es: 'Diseñador Gráfico Senior',
      en: 'Senior Graphic Designer',
    },
    company: 'Freelance',
    period: { es: '2021 — Presente', en: '2021 — Present' },
    location: { es: 'Remoto / Internacional', en: 'Remote / International' },
    highlights: {
      es: [
        'Diseño de campañas, contenido digital y piezas institucionales para marcas globales.',
        'Creación de sistemas visuales coherentes con objetivos de comunicación y marketing.',
        'Colaboración remota con equipos multidisciplinarios usando Figma y Adobe Creative Cloud.',
      ],
      en: [
        'Campaigns, digital content, and institutional materials for international brands.',
        'Visual systems aligned with communication and marketing goals.',
        'Remote collaboration with multidisciplinary teams using Figma and Adobe Creative Cloud.',
      ],
    },
  },
]

export const education: Education[] = [
  {
    degree: { es: 'Ingeniería en Software', en: 'Software Engineering' },
    institution: 'Universidad del Caribe (UNICARIBE)',
    period: { es: '2024 — En curso', en: '2024 — In progress' },
  },
  {
    degree: {
      es: 'Técnico Superior en Administración de Redes',
      en: 'Higher Technician in Network Administration',
    },
    institution: 'Instituto Técnico Superior Comunitario (ITSC)',
    period: { es: '2018 — 2020 · Cum Laude', en: '2018 — 2020 · Cum Laude' },
  },
]

export const courses = [
  { es: 'Desarrollo Web Full Stack Avanzado', en: 'Advanced Full-Stack Web Development' },
  { es: 'ASP.NET Core & Web API', en: 'ASP.NET Core & Web API' },
  { es: 'JavaScript / TypeScript', en: 'JavaScript / TypeScript' },
  { es: 'React & Next.js', en: 'React & Next.js' },
  { es: 'Node.js & REST APIs', en: 'Node.js & REST APIs' },
  { es: 'JWT & Seguridad', en: 'JWT & Security' },
  { es: 'SQL Server & PostgreSQL', en: 'SQL Server & PostgreSQL' },
  { es: 'Git & GitHub', en: 'Git & GitHub' },
  { es: 'Docker', en: 'Docker' },
  { es: 'n8n', en: 'n8n' },
  { es: 'Figma UI/UX', en: 'Figma UI/UX' },
  { es: 'WordPress', en: 'WordPress' },
  { es: 'Angular', en: 'Angular' },
  { es: 'C#', en: 'C#' },
]
