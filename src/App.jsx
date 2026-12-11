import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import { Loading } from './components/Status.jsx'
import CourseDetail from './pages/CourseDetail.jsx'
import Home from './pages/Home.jsx'
import Materials from './pages/Materials.jsx'
import NotFound from './pages/NotFound.jsx'
import Pokedex from './pages/Pokedex.jsx'
import PokemonDetail from './pages/PokemonDetail.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Videos from './pages/Videos.jsx'

const GuideViewer = lazy(() => import('./pages/GuideViewer.jsx'))

// Tabla de rutas de donkiwi.cl. Layout envuelve a todas las páginas (navbar + footer).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cursos/:courseId" element={<CourseDetail />} />
        <Route path="proyectos" element={<Portfolio />} />
        <Route path="portafolio" element={<Portfolio />} />
        <Route path="material" element={<Materials />} />
        <Route
          path="material/:slug"
          element={
            <Suspense fallback={<Loading text="Cargando guía…" />}>
              <GuideViewer />
            </Suspense>
          }
        />
        <Route path="videos" element={<Videos />} />
        <Route path="pokedex" element={<Pokedex />} />
        <Route path="pokedex/:name" element={<PokemonDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
