import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p className="lead">Esta página no existe en donkiwi.cl… ¡ni siquiera en la hierba alta!</p>
      <div className="actions" style={{ justifyContent: 'center' }}>
        <Link to="/" className="btn btn--primary">
          Volver al inicio
        </Link>
        <Link to="/proyectos" className="btn">
          Ver proyectos
        </Link>
      </div>
    </section>
  )
}
