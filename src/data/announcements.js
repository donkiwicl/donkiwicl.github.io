/**
 * Avisos curados para el tablón de inicio de donkiwi.cl.
 *
 * Cómo publicar un nuevo aviso:
 *  Opción A (rápida desde GitHub web o móvil): abre un Issue en
 *    https://github.com/donkiwicl/donkiwicl.github.io/issues con la etiqueta "aviso"
 *    (y opcionalmente "dsy1102" | "dsy1103" | "dsy1104" | "rqy1101" y "taller" | "evaluacion").
 *    El workflow programado lo sincroniza automáticamente en announcements.json.
 *  Opción B (manual): agrega o edita un objeto aquí; si incluyes `expiresAt` (YYYY-MM-DD),
 *    el aviso se oculta automáticamente al vencer.
 */
export const CURATED_ANNOUNCEMENTS = [
  {
    id: 'donkiwi-cl-hub',
    kind: 'recurso',
    course: 'general',
    date: '2026-12-11',
    title: 'Nuevo hub académico en donkiwi.cl',
    summary:
      'Ahora puedes buscar todos los repositorios por asignatura, leer las guías paso a paso directamente en la web y ver las clases grabadas de @DonKiwiKawaii sin límites de consulta.',
    link: '/proyectos',
    linkLabel: 'Explorar proyectos',
    external: false,
  },
  {
    id: 'taller-poo-examen',
    kind: 'taller',
    course: 'dsy1102',
    date: '2026-12-07',
    title: 'Grabaciones del Taller POO Examen y serie Vivero JDBC disponibles',
    summary:
      'Ya están cargadas las grabaciones del taller de preparación de examen junto al repositorio poo_vivero_bd y los 4 videos de migración a MySQL/Oracle.',
    link: '/cursos/dsy1102',
    linkLabel: 'Ir a DSY1102',
    external: false,
  },
  {
    id: 'taller-aws-dsy1104',
    kind: 'recurso',
    course: 'dsy1104',
    date: '2026-11-28',
    title: 'Material del Taller de Despliegue AWS + Docker',
    summary:
      'Disponible la presentación interactiva, el entorno docker-compose y los repositorios frontend/backend en dsy1104-meta.',
    link: 'https://donkiwi.cl/dsy1104-meta/',
    linkLabel: 'Ver taller AWS ↗',
    external: true,
  },
]
