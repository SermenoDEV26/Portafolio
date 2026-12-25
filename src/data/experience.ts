import type { EducationItem, ExperienceItem } from '../types/portfolio.types';

export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-web-dev',
    role: 'Desarrollador Web (Medio Tiempo)',
    organization: '[Nombre de la empresa]', // Reemplazar con el nombre real
    period: 'Ene 2026 — Actualidad',
    highlights: [
      'Desarrollo y mantenimiento de interfaces y temas a medida utilizando WordPress, PHP y arquitectura SCSS modular.',
      'Cumplimiento de entregas semanales bajo seguimiento de tareas y tiempos en ClickUp y Clockify.',
      'Aplicación de buenas prácticas de maquetación responsiva, orden en código y control de versiones.',
    ],
  },
  {
    id: 'exp-proyectos-uca',
    role: 'Desarrollo de Proyectos Full-Stack y Datos',
    organization: 'UCA e Independiente',
    period: '2024 — Actualidad',
    highlights: [
      'Participación activa en equipos de desarrollo (roles backend, bases de datos y despliegue) usando ramas en GitHub y tableros ágiles.',
      'Diseño integral de soluciones en producción desde el modelado de base de datos hasta el despliegue web en la nube.',
      'Construcción de arquitecturas contenerizadas con Docker, servidores Linux y tableros analíticos en Power BI.',
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    id: 'edu-uca',
    degree: 'Ingeniería Informática',
    institution: 'Universidad Centroamericana José Simeón Cañas (UCA)',
    period: '2023 — Actualidad (4.º año en curso)',
    detail:
      'Enfoque en ingeniería de software, administración de bases de datos, redes, seguridad informática y análisis de algoritmos.',
  },
  {
    id: 'edu-automotriz',
    degree: 'Técnico Automotriz',
    institution: 'Bachillerato Técnico Vocacional Jesús Obrero',
    period: 'Formación Técnica',
    detail:
      'Base sólida en diagnóstico metódico, mantenimiento preventivo y resolución estructurada de fallas técnicas.',
  },
];