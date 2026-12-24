import type { SpecialtyItem } from '../types/portfolio.types';

export const specialtiesData: SpecialtyItem[] = [
  {
    id: 'desarrollo-fullstack',
    title: 'DESARROLLO FULL-STACK',
    icon: 'code',
    description:
      'Creación de páginas y aplicaciones web completas, mantenibles y pensadas para operar de forma confiable en producción.',
    bullets: [
      'Interfaces responsivas con React, TypeScript y SCSS modular',
      'APIs REST y lógica de negocio con Node.js y Express',
      'Aplicación de lógica estructurada y análisis de algoritmos',
      'Despliegue web y control de versiones con Git y GitHub',
    ],
    filterCategory: 'fullstack',
  },
  {
    id: 'bases-datos-bi',
    title: 'BASES DE DATOS & BI',
    icon: 'database',
    description:
      'Diseño, administración y explotación de datos para transformar registros operativos en decisiones respaldadas.',
    bullets: [
      'Administración y modelado relacional (SQL Server y PostgreSQL)',
      'Consultas optimizadas, vistas y procesos ETL en T-SQL',
      'Business Intelligence con Excel y Power BI para análisis de datos',
      'Limpieza de datos y construcción de indicadores clave (KPIs)',
    ],
    filterCategory: 'data-bi',
  },
  {
    id: 'redes-seguridad',
    title: 'REDES & SEGURIDAD EN DESARROLLO',
    icon: 'shield',
    description:
      'Protección de aplicaciones y servicios desde la etapa de arquitectura hasta la configuración de red y servidor.',
    bullets: [
      'Buenas prácticas de seguridad en entornos de desarrollo (OWASP)',
      'Autenticación, control de accesos y manejo seguro de credenciales',
      'Fundamentos de redes de computadoras y servidores Linux',
      'Contenerización de entornos con Docker y configuración de firewalls',
    ],
    filterCategory: 'security-backend',
  },
  {
    id: 'gestion-proyectos',
    title: 'GESTIÓN DE PROYECTOS TI',
    icon: 'kanban',
    description:
      'Organización estructurada del ciclo de vida del software cuidando alcances, tiempos y estándares de calidad.',
    bullets: [
      'Planificación ágil por sprints y seguimiento en Jira / ClickUp',
      'Levantamiento de requerimientos, casos de uso y diagramación',
      'Documentación técnica, planes de prueba y análisis de riesgos',
      'Coordinación y trabajo colaborativo en equipos multidisciplinarios',
    ],
    filterCategory: 'all',
  },
];