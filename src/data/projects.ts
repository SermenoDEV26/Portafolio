import type { ProjectCategory, ProjectItem } from '../types/portfolio.types';

export interface ProjectFilterOption {
  value: ProjectCategory;
  label: string;
}

export const projectFilters: ProjectFilterOption[] = [
  { value: 'all', label: 'Todos' },
  { value: 'fullstack', label: 'Full-Stack' },
  { value: 'data-bi', label: 'Datos & BI' },
  { value: 'security-backend', label: 'Seguridad & Backend' },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'cuadre-transporte',
    title: 'CUADRE — GESTIÓN DE FLOTA Y LIQUIDACIONES',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    featured: true,
    statusTag: 'SISTEMA FULL-STACK · EN PRODUCCIÓN',
    problem:
      'El control de ingresos diarios, gastos de taller y liquidaciones de conductores se llevaba de forma manual en papel, generando errores de cálculo y poca visibilidad financiera.',
    solution:
      'Planificación completa por sprints, API REST con Node.js y Express protegida mediante Firebase Authentication, persistencia relacional en SQL Server e interfaz web responsiva para reportes y cuadre diario.',
    summary:
      'Aplicación web full-stack para administrar unidades de transporte, gastos de mantenimiento y liquidaciones diarias en tiempo real.',
    stack: [
      'Node.js',
      'Express',
      'SQL Server',
      'Firebase Auth',
      'JavaScript',
      'SCSS',
    ],
    image: '/images/projects/cuadre.webp',
    liveUrl: 'https://tu-demo-cuadre.vercel.app', // Reemplazar con URL real de Vercel
    repoUrl: 'https://github.com/tu-usuario/Registro_Transporte', // Reemplazar con repo real
  },
  {
    id: 'data-warehouse-bi',
    title: 'DATA WAREHOUSE & BI ANALYTICS',
    category: 'data-bi',
    categoryLabel: 'Datos & BI',
    problem:
      'Los datos operativos de ventas y entregas estaban dispersos en tablas transaccionales sin una estructura optimizada para análisis histórico ni seguimiento de KPIs.',
    solution:
      'Diseño e implementación de un Data Warehouse en esquema estrella (tabla de hechos y dimensiones), procesos ETL en T-SQL y tableros ejecutivos en Power BI y Excel.',
    summary:
      'Modelo en esquema estrella, procesos ETL en SQL Server y reportes interactivos para consolidar indicadores clave de negocio en Power BI y Excel.',
    stack: ['SQL Server', 'T-SQL', 'ETL', 'Power BI', 'Excel BI'],
    image: '/images/projects/data-warehouse-bi.webp',
    repoUrl: 'https://github.com/tu-usuario/data-warehouse-bi', // Opcional: quitar si es privado
  },
  {
    id: 'level-backend-docker',
    title: 'LEVEL — BACKEND SEGURO Y DOCKER',
    category: 'security-backend',
    categoryLabel: 'Seguridad & Backend',
    problem:
      'Se requería una plataforma colaborativa de gestión de videojuegos capaz de validar controles de acceso, auditar fallos comunes y desplegarse de forma reproducible entre todo el equipo.',
    solution:
      'Implementación del backend modular en TypeScript y Node.js con PostgreSQL contenerizado en Docker, aplicando controles de autenticación, roles y mitigación de vulnerabilidades OWASP.',
    summary:
      'Backend tipado y base de datos PostgreSQL en Docker desarrollado en equipo bajo prácticas de seguridad (OWASP), control de accesos y auditoría de vulnerabilidades.',
    stack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'OWASP'],
    image: '/images/projects/level-security.webp',
    repoUrl: 'https://github.com/tu-usuario/biblioteca-videojuegos',
  },
  {
    id: 'panel-gestion-envios',
    title: 'PANEL WEB DE GESTIÓN DE ENVÍOS',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    problem:
      'Los operadores necesitaban una vista centralizada para consultar estados, gestionar registros y actualizar órdenes sin recargar flujos completos.',
    solution:
      'Desarrollo de vistas operativas responsivas con arquitectura modular de estilos, modales interactivos y consumo desacoplado de servicios backend.',
    summary:
      'Interfaz web responsiva con vistas operativas y modales interactivos integrados a servicios backend bajo flujos ordenados de control de versiones.',
    stack: ['React', 'TypeScript', 'SCSS', 'REST API', 'Git'],
    image: '/images/projects/panel-envios.webp',
    repoUrl: 'https://github.com/tu-usuario/panel-envios',
  },
];