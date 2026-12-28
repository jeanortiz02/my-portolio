import type { Education, Experience, Project, SkillGroup } from '../types/portfolio'

const thumbnail = (id: string, size = 'maxresdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`

export const projects: Project[] = [
  {
    title: 'Teslo Shop',
    description: {
      es: 'Una tienda en línea con inventario, pagos por PayPal y panel de administración.',
      en: 'An online store with inventory, PayPal payments and an admin panel.',
    },
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'PayPal'],
    image: thumbnail('9rvSCjKEbZk'),
    demoUrl: 'https://www.youtube.com/watch?v=9rvSCjKEbZk',
    codeUrl: 'https://github.com/jeanortiz02/teslo-shop',
  },
  {
    title: 'UpTask',
    description: {
      es: 'Para organizar proyectos y tareas en equipo, con usuarios y permisos.',
      en: 'For organizing projects and tasks as a team, with users and permissions.',
    },
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: thumbnail('clFrJqN2L3M'),
    demoUrl: 'https://www.youtube.com/watch?v=clFrJqN2L3M',
    codeUrl: 'https://github.com/jeanortiz02/uptask-mern',
  },
  {
    title: 'Quiosco de Pedidos',
    description: {
      es: 'Pedidos para un quiosco: el cliente pide y la cocina lo ve.',
      en: 'Kiosk ordering: the customer orders and the kitchen sees it.',
    },
    stack: ['Next.js', 'TypeScript', 'MongoDB'],
    image: thumbnail('42nZ3We3ftU', 'hqdefault'),
    demoUrl: 'https://www.youtube.com/watch?v=42nZ3We3ftU',
    codeUrl: 'https://github.com/jeanortiz02/quiosco-next',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: { es: 'Desarrollo Frontend', en: 'Frontend Development' },
    skills: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Zustand', 'React Hook Form', 'Zod'],
  },
  {
    title: { es: 'Backend & APIs', en: 'Backend & APIs' },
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
    skills: ['PostgreSQL', 'SQL Server', 'MongoDB', { es: 'Modelado Relacional', en: 'Relational Modeling' }],
  },
  {
    title: { es: 'Herramientas & DevOps', en: 'Tools & DevOps' },
    skills: ['Git & GitHub', 'Docker', 'Visual Studio', 'VS Code', 'N8N Automation'],
  },
  {
    title: { es: 'UI/UX & Diseño', en: 'UI/UX & Design' },
    skills: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Design Systems'],
  },
  {
    title: { es: 'Soporte & Infraestructura TI', en: 'IT Support & Infrastructure' },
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
    summary: { es: 'Sigo ahí, resolviendo problemas todos los días.', en: 'I am still there, solving problems every day.' },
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
    summary: { es: 'Por eso me fijo tanto en cómo se ve lo que programo.', en: 'That is why I care so much about how what I code looks.' },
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
    period: { es: '2024 — Finales de 2027', en: '2024 — Late 2027' },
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
