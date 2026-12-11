import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo?.(0, 0)
  }, [pathname])

  return (
    <div className="app">
      <a className="skip-link" href="#contenido">
        Ir al contenido principal
      </a>
      <Navbar />
      <main id="contenido" className="container">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
