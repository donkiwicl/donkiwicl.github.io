// Catálogo de asignaturas y reglas de clasificación automática para repositorios y videos.
export const COURSES = [
  {
    id: 'dsy1102',
    code: 'DSY1102',
    name: 'Desarrollo Orientado a Objetos',
    shortName: 'POO',
    summary:
      'Fundamentos de POO en Java, herencia, colecciones, interfaces gráficas con JavaFX, persistencia JDBC (MySQL/Oracle) y flujo de trabajo con Git y GitHub.',
    stack: ['Java', 'JavaFX', 'JDBC', 'MySQL / Oracle', 'Git & GitHub'],
  },
  {
    id: 'dsy1103',
    code: 'DSY1103',
    name: 'Desarrollo Fullstack I',
    shortName: 'Fullstack I',
    summary:
      'Construcción de servicios backend en Java y Spring Boot, arquitectura de microservicios, pruebas automatizadas y buenas prácticas REST.',
    stack: ['Java', 'Spring Boot', 'Microservicios', 'REST API', 'Testing'],
  },
  {
    id: 'dsy1104',
    code: 'DSY1104',
    name: 'Desarrollo Fullstack II',
    shortName: 'Fullstack II',
    summary:
      'Aplicaciones web con React + Vite, seguridad con JWT, API Gateway, contenedores Docker, pruebas con Vitest/Playwright y despliegue en AWS y GitHub Pages.',
    stack: ['React', 'Vite', 'JWT', 'Docker', 'AWS', 'Vitest / Playwright'],
  },
  {
    id: 'rqy1101',
    code: 'RQY1101',
    name: 'Ingeniería de Requisitos e ISW',
    shortName: 'Requisitos / ISW',
    summary:
      'Enfoques predictivo y ágil, marco Scrum, levantamiento de requisitos, Product Backlog y prototipado funcional.',
    stack: ['Scrum', 'Agilidad', 'Requisitos', 'Prototipado'],
  },
]

export const COURSE_MAP = Object.fromEntries(COURSES.map((course) => [course.id, course]))

const COURSE_RULES = [
  {
    id: 'dsy1104',
    patterns: [
      /dsy1104/i,
      /^fs2[_-]/i,
      /(?:^|[\s_-])fs2(?:$|[\s_-])/i,
      /full\s*stack\s*(?:2|ii)\b/i,
      /^donkiwicl\.github\.io$/i,
      /^2026-02_007d_pets$/i,
    ],
  },
  {
    id: 'dsy1103',
    patterns: [
      /dsy1103/i,
      /^fullstack1/i,
      /full\s*stack\s*(?:1|i)\b/i,
      /(?:^|[\s_-])fs1(?:$|[\s_-])/i,
      /^ecommerce/i,
      /^ejemplo_microservicios$/i,
      /^biblioteca/i,
      /^demo-users$/i,
      /^kiosko-core$/i,
    ],
  },
  {
    id: 'dsy1102',
    patterns: [
      /dsy1102/i,
      /^poo[_-]/i,
      /[_-]poo[_-]/i,
      /\bpoo\b/i,
      /\bjavafx\b/i,
      /\bvivero\b/i,
      /\bjdbc\b/i,
    ],
  },
  {
    id: 'rqy1101',
    patterns: [
      /rqy110[12]/i,
      /^protoisw$/i,
      /ingenier[ií]a de (requisitos|software)/i,
      /\bscrum\b/i,
    ],
  },
]

/**
 * Clasifica un repositorio en una asignatura usando nombre, descripción y topics.
 * Si no coincide con ninguna regla, devuelve 'general'.
 */
export function classifyRepo(repo) {
  const name = repo.name ?? ''
  const text = `${name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')}`

  for (const rule of COURSE_RULES) {
    if (rule.patterns.some((pattern) => pattern.test(name) || pattern.test(text))) {
      return rule.id
    }
  }
  return 'general'
}

/**
 * Clasifica un video de YouTube según título, descripción y repositorio enlazado.
 */
export function classifyVideo(video) {
  const text = `${video.title ?? ''} ${video.description ?? ''} ${video.repoName ?? ''}`
  for (const rule of COURSE_RULES) {
    if (rule.patterns.some((pattern) => pattern.test(text))) {
      return rule.id
    }
  }
  return 'general'
}

export function getCourseById(id) {
  return COURSE_MAP[id] ?? null
}

export function getCourseLabel(courseId) {
  const course = COURSE_MAP[courseId]
  return course ? `${course.code} · ${course.shortName}` : 'General'
}
