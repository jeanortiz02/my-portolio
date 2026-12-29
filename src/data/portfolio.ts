import certiplusBadge from '../assets/certiplus-badge.webp'
import personalOs from '../assets/personal-os.webp'
import francis from '../assets/testimonials/francis.webp'
import nohemi from '../assets/testimonials/nohemi.webp'
import tecnoFurniture from '../assets/tecnofurniture.webp'
import type { Certification, Education, Experience, Project, Service, SkillGroup, Testimonial } from '../types/portfolio'

const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`

export const projects: Project[] = [
  {
    title: 'Personal OS',
    description: {
      es: 'Un sistema con todo centralizado: proyectos, hábitos, tareas diarias, cuidado del vehículo y la vida en pareja. Está en producción.',
      en: 'One system with everything in one place: projects, habits, daily tasks, vehicle care and life as a couple. Live in production.',
    },
    stack: ['Next.js', 'TypeScript', 'Drizzle', 'Neon', 'Better Auth'],
    image: personalOs,
    liveUrl: 'https://personal-os-one-rosy.vercel.app/',
    demoAccess: { email: 'test.local@local.com', password: 'temporal12345678910' },
  },
  {
    title: 'TecnoFurniture',
    description: {
      es: 'Para asistir la producción de muebles en un taller y llevar el control: inventario, empleados, carga de trabajo, maquinaria y recursos.',
      en: 'Supports furniture production in a workshop and keeps it under control: inventory, employees, workload, machinery and resources.',
    },
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Better Auth'],
    image: tecnoFurniture,
    liveUrl: 'https://tecnofurniture.vercel.app/',
    loginPath: '/acceso',
    demoAccess: { email: 'admin', password: 'admin' },
  },
  {
    title: 'Teslo Shop',
    description: {
      es: 'Una tienda en línea con inventario, pagos por PayPal y panel de administración.',
      en: 'An online store with inventory, PayPal payments and an admin panel.',
    },
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'PayPal'],
    image: thumbnail('9rvSCjKEbZk'),
    videoUrl: 'https://www.youtube.com/watch?v=9rvSCjKEbZk',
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
    videoUrl: 'https://www.youtube.com/watch?v=clFrJqN2L3M',
    codeUrl: 'https://github.com/jeanortiz02/uptask-mern',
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
    title: { es: 'WordPress', en: 'WordPress' },
    skills: [
      'Elementor',
      { es: 'Páginas corporativas', en: 'Corporate websites' },
      'Landing pages',
      { es: 'Rediseño web', en: 'Website redesign' },
    ],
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

export const certification: Certification = {
  name: 'Full Stack Developer Expert',
  issuer: 'Certiplus',
  badge: certiplusBadge,
  period: { es: 'Dic 2026 — Dic 2029', en: 'Dec 2026 — Dec 2029' },
  verifyUrl: 'https://certiplus.io/certification/validation?id=648fad30-5ca8-4f4f-8d97-63c679c867a9',
}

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

export const testimonials: Testimonial[] = [
  {
    name: 'Pr. Francis Contreras',
    role: { es: 'Secretario ejecutivo, Adventistas del Sureste', en: 'Executive Secretary, Southeast Adventists' },
    quote: {
      es: 'Trabajar con Jean Carlos fue un antes y un después para nuestra presencia digital. La nueva web superó nuestras expectativas tanto en diseño como en funcionalidad. Destaco su organización, enfoque técnico y compromiso con el proyecto.',
      en: 'Working with Jean Carlos was a turning point for our digital presence. The new website exceeded our expectations in both design and functionality. I highlight their organization, technical focus and commitment to the project.',
    },
    photo: francis,
  },
  {
    name: 'Nohemí Belandria',
    role: { es: 'Gerente de proyectos de redes sociales', en: 'Social media project manager' },
    quote: {
      es: 'Excelente diseño, enfoque minimalista y cumplimiento en los tiempos de entrega. Profesional, comprometido y muy fácil de trabajar.',
      en: 'Excellent design, a minimalist approach and on-time delivery. Professional, committed and very easy to work with.',
    },
    photo: nohemi,
  },
]

export const services: Service[] = [
  {
    kind: 'web',
    title: { es: 'Diseño web', en: 'Web design' },
    description: {
      es: 'Diseño páginas web modernas, visualmente atractivas y enfocadas en la experiencia del usuario.',
      en: 'I design modern, good-looking websites focused on the user experience.',
    },
    items: [
      { es: 'Diseño web personalizado', en: 'Custom web design' },
      { es: 'Diseño responsive', en: 'Responsive design' },
      { es: 'Estructura visual orientada a conversión', en: 'Visual structure built to convert' },
    ],
  },
  {
    kind: 'code',
    title: { es: 'Programación', en: 'Programming' },
    description: {
      es: 'Desarrollo a medida mediante programación, aplicando buenas prácticas de desarrollo de software.',
      en: 'Custom development in code, following good software development practices.',
    },
    items: [
      { es: 'Aplicaciones web a medida', en: 'Custom web applications' },
      { es: 'APIs y bases de datos', en: 'APIs and databases' },
      { es: 'Inicio de sesión y panel de administración', en: 'Login and admin panel' },
    ],
  },
  {
    kind: 'graphic',
    title: { es: 'Diseño gráfico', en: 'Graphic design' },
    description: {
      es: 'Diseño piezas gráficas que fortalecen la identidad visual de tu marca.',
      en: 'I design graphics that strengthen your brand’s visual identity.',
    },
    items: [
      { es: 'Diseño gráfico digital', en: 'Digital graphic design' },
      { es: 'Recursos para web y redes sociales', en: 'Assets for web and social media' },
      { es: 'Coherencia visual y branding básico', en: 'Visual consistency and basic branding' },
    ],
  },
]
