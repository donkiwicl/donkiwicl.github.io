import { useState } from 'react'
import MaterialCard from '../components/MaterialCard.jsx'
import { getMaterials } from '../services/catalog.js'
import { COURSES } from '../services/courses.js'

const COURSE_TABS = [
  { id: 'all', label: 'Todo el material' },
  ...COURSES.map((c) => ({ id: c.id, label: `${c.code} · ${c.shortName}` })),
]

export default function Materials() {
  const [course, setCourse] = useState('all')
  const items = getMaterials(course)

  return (
    <section>
      <header className="page-header">
        <p className="eyebrow">Guías, presentaciones y talleres</p>
        <h1>Material de apoyo</h1>
        <p className="lead">
          Guías paso a paso legibles directamente en donkiwi.cl, presentaciones interactivas
          publicadas en GitHub Pages y repositorios base de cada asignatura.
        </p>
      </header>

      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filtrar material por asignatura">
          {COURSE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={course === tab.id ? 'chip chip--active' : 'chip'}
              aria-pressed={course === tab.id}
              onClick={() => setCourse(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <p className="muted">
        {items.length === 1 ? '1 recurso disponible' : `${items.length} recursos disponibles`}
      </p>

      <div className="grid grid--materials">
        {items.map((item) => (
          <MaterialCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
