// Material de apoyo curado por asignatura: guías internas en Markdown, presentaciones web y repos clave.
// Para agregar un nuevo recurso, basta con añadir un objeto a MATERIALS.

export const INTERNAL_GUIDES = [
  {
    slug: 'guia-react-vitest-playwright',
    course: 'dsy1104',
    type: 'Guía paso a paso',
    title: 'React + Vite + Vitest + Playwright + GitHub Pages',
    summary:
      'Guía completa desde una carpeta vacía: creación del proyecto con React Compiler, React Router, consumo de APIs, cobertura de pruebas, E2E y despliegue automático.',
    sourceFile: 'GUIA_INSTALACION.md',
    tags: ['React 19', 'Vitest', 'Playwright', 'CI/CD'],
  },
  {
    slug: 'guia-jasmine-karma',
    course: 'dsy1104',
    type: 'Guía espejo',
    title: 'Pruebas con Jasmine + Karma + Istanbul (Chrome real)',
    summary:
      'Versión espejo de la guía de instalación reemplazando Vitest + Playwright por Jasmine, Karma, karma-coverage e informes JUnit en GitHub Actions.',
    sourceFile: 'GUIA_INSTALACION_JASMINE_KARMA.md',
    tags: ['Jasmine', 'Karma', 'Istanbul', 'JUnit'],
  },
]

export const MATERIALS = [
  // Guías internas renderizadas directamente en donkiwi.cl
  ...INTERNAL_GUIDES.map((guide) => ({
    id: guide.slug,
    course: guide.course,
    type: guide.type,
    title: guide.title,
    summary: guide.summary,
    internalTo: `/material/${guide.slug}`,
    actionLabel: 'Leer guía aquí',
    repoUrl: `https://github.com/donkiwicl/donkiwicl.github.io/blob/main/${guide.sourceFile}`,
    tags: guide.tags,
    featured: true,
  })),

  // DSY1102 — POO
  {
    id: 'curso-git-github-dsy1102',
    course: 'dsy1102',
    type: 'Curso + Slides',
    title: 'Curso de Git y GitHub para DSY1102',
    summary:
      '6 módulos, 4 laboratorios prácticos y presentación interactiva para aprender Git CLI, ramas, Pull Requests e integración con IntelliJ IDEA.',
    url: 'https://donkiwi.cl/curso-git-github-dsy1102/',
    actionLabel: 'Abrir presentación ↗',
    repoUrl: 'https://github.com/donkiwicl/curso-git-github-dsy1102',
    tags: ['Git', 'GitHub', 'IntelliJ', 'Laboratorios'],
    featured: true,
  },
  {
    id: 'poo-tableview-observable',
    course: 'dsy1102',
    type: 'Presentación + Código',
    title: 'JavaFX: TableView, propiedades y ObservableList',
    summary:
      'Ejemplo práctico con presentación interactiva para vincular colecciones observables y tablas en interfaces JavaFX.',
    url: 'https://donkiwi.cl/poo_tableview_observable/',
    actionLabel: 'Abrir presentación ↗',
    repoUrl: 'https://github.com/donkiwicl/poo_tableview_observable',
    tags: ['JavaFX', 'TableView', 'ObservableList'],
    featured: true,
  },
  {
    id: 'poo-vivero-bd',
    course: 'dsy1102',
    type: 'Caso guiado + Videos',
    title: 'Vivero Hojas del Sur · JDBC (MySQL/Oracle) + JavaFX',
    summary:
      'Repositorio base de los talleres EP3 y Examen y de la serie de 4 videos en YouTube: migración desde JSON a base de datos con DAO y JavaFX.',
    url: 'https://donkiwi.cl/poo_vivero_bd/',
    actionLabel: 'Ver sitio del caso ↗',
    repoUrl: 'https://github.com/donkiwicl/poo_vivero_bd',
    tags: ['JDBC', 'DAO', 'MySQL', 'Oracle'],
    featured: true,
  },
  {
    id: 'poo-examples',
    course: 'dsy1102',
    type: 'Ejemplos',
    title: 'Ejemplos autoconclusivos de POO y JavaFX',
    summary:
      'Colección de casos puntuales y completos tipo Fonda para estudiar modelamiento, herencia y escenas JavaFX.',
    repoUrl: 'https://github.com/donkiwicl/poo_examples',
    url: 'https://github.com/donkiwicl/poo_examples',
    actionLabel: 'Ver repositorio ↗',
    tags: ['Java', 'POO', 'JavaFX'],
  },
  {
    id: 'poo-dummies',
    course: 'dsy1102',
    type: 'Apunte web',
    title: 'POO Dummies — Apunte introductorio',
    summary: 'Guía web resumida de apoyo para repasar conceptos esenciales de Programación Orientada a Objetos.',
    url: 'https://donkiwi.cl/poo_dummies/',
    actionLabel: 'Abrir apunte ↗',
    repoUrl: 'https://github.com/donkiwicl/poo_dummies',
    tags: ['POO', 'Repaso'],
  },

  // DSY1103 — Fullstack I
  {
    id: 'ejemplo-microservicios',
    course: 'dsy1103',
    type: 'Arquitectura',
    title: 'Ejemplo de Microservicios (DSY1103)',
    summary: 'Proyecto de referencia en Java / Spring Boot para arquitectura de microservicios en Fullstack I.',
    url: 'https://github.com/donkiwicl/ejemplo_microservicios',
    repoUrl: 'https://github.com/donkiwicl/ejemplo_microservicios',
    actionLabel: 'Ver repositorio ↗',
    tags: ['Spring Boot', 'Microservicios'],
    featured: true,
  },
  {
    id: 'sol-ef1-fs1',
    course: 'dsy1103',
    type: 'Solucionario',
    title: 'Solucionario Evaluación Formativa FS1',
    summary: 'Desarrollo paso a paso de la Evaluación Formativa 1 de Desarrollo Fullstack I en Spring Boot.',
    url: 'https://github.com/donkiwicl/sol-ef1-fs1-2026-01',
    repoUrl: 'https://github.com/donkiwicl/sol-ef1-fs1-2026-01',
    actionLabel: 'Ver repositorio ↗',
    tags: ['Spring Boot', 'Evaluación'],
  },
  {
    id: 'biblioteca-testing',
    course: 'dsy1103',
    type: 'Testing',
    title: 'Biblioteca Testing en Java',
    summary: 'Ejemplos prácticos de pruebas unitarias sobre un dominio de biblioteca en Java.',
    url: 'https://github.com/donkiwicl/biblioteca-testing',
    repoUrl: 'https://github.com/donkiwicl/biblioteca-testing',
    actionLabel: 'Ver repositorio ↗',
    tags: ['Java', 'Testing'],
  },

  // DSY1104 — Fullstack II
  {
    id: 'dsy1104-meta',
    course: 'dsy1104',
    type: 'Taller + Slides',
    title: 'Taller de despliegue AWS + Docker (dsy1104-meta)',
    summary:
      'Repositorio paraguas con docker-compose, submódulos frontend (React) y backend (Spring Boot), guías y presentación web del taller AWS.',
    url: 'https://donkiwi.cl/dsy1104-meta/',
    actionLabel: 'Abrir presentación ↗',
    repoUrl: 'https://github.com/donkiwicl/dsy1104-meta',
    tags: ['AWS', 'Docker', 'Spring Boot', 'React'],
    featured: true,
  },
  {
    id: 'fs2-react-ejemplos',
    course: 'dsy1104',
    type: 'Ejemplos + Sitio',
    title: 'Ejemplos autoconclusivos de React',
    summary: 'Casos prácticos de localStorage, manejo de sesión de usuario y navegación SPA en React.',
    url: 'https://donkiwi.cl/fs2-react-ejemplos/',
    actionLabel: 'Ver ejemplos ↗',
    repoUrl: 'https://github.com/donkiwicl/fs2-react-ejemplos',
    tags: ['React', 'SPA', 'localStorage'],
  },
  {
    id: 'fs2-jwt',
    course: 'dsy1104',
    type: 'Caso práctico',
    title: 'Autenticación JWT (Spring Security + React)',
    summary: 'API REST protegida con JWT en Spring Boot junto a su cliente frontend en React.',
    url: 'https://github.com/donkiwicl/fs2_jwt_backend',
    repoUrl: 'https://github.com/donkiwicl/fs2_jwt_backend',
    actionLabel: 'Ver backend JWT ↗',
    tags: ['JWT', 'Spring Security', 'React'],
  },
  {
    id: 'demo-pokedex-anexo',
    course: 'dsy1104',
    type: 'Proyecto anexo',
    title: 'Demo en vivo: Pokédex con React + PokeAPI',
    summary:
      'Ejemplo funcional incluido como proyecto anexo de DSY1104 para mostrar consumo de API REST, paginación en URL y pruebas con Vitest/Playwright.',
    internalTo: '/pokedex',
    actionLabel: 'Abrir demo Pokédex',
    repoUrl: 'https://github.com/donkiwicl/donkiwicl.github.io',
    tags: ['React Router', 'PokeAPI', 'Demo'],
  },

  // RQY1101 — Ingeniería de Requisitos / ISW
  {
    id: 'rqy1101-scrum',
    course: 'rqy1101',
    type: 'Presentación + PDF',
    title: 'Introducción a Metodologías Ágiles y Scrum',
    summary:
      'Presentación web con notas del orador (20 diapositivas), además de archivos PPTX y PDF editables para clase.',
    url: 'https://donkiwi.cl/rqy1101-material/',
    actionLabel: 'Abrir presentación ↗',
    repoUrl: 'https://github.com/donkiwicl/rqy1101-material',
    tags: ['Scrum', 'Agilidad', 'Slides', 'PDF'],
    featured: true,
  },
  {
    id: 'protoisw',
    course: 'rqy1101',
    type: 'Prototipo',
    title: 'Prototipo de Ingeniería de Software',
    summary: 'Ejemplo interactivo de prototipado web para Ingeniería de Software.',
    url: 'https://donkiwi.cl/protoisw/',
    actionLabel: 'Ver prototipo ↗',
    repoUrl: 'https://github.com/donkiwicl/protoisw',
    tags: ['Prototipo', 'ISW'],
  },
]
