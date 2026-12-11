import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockFetch, pikachu, pokemonList } from './test/mocks.js'
import { renderAt } from './test/renderWithRouter.jsx'

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    mockFetch({
      '/pokemon?limit=24&offset=0': pokemonList,
      '/pokemon?limit=24&offset=24': pokemonList,
      '/pokemon?limit=24&offset=2352': { count: 48, results: [] },
      '/pokemon/pikachu': pikachu,
    }),
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Hub donkiwi.cl y navegación', () => {
  it('muestra la portada con avisos, cursos, videos y enlaces a GitHub/YouTube', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('DonKiwi')
    expect(screen.getByRole('heading', { name: 'Asignaturas' })).toBeInTheDocument()
    expect(screen.getByText('Desarrollo Orientado a Objetos')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /github ↗/i })[0]).toHaveAttribute(
      'href',
      'https://github.com/donkiwicl',
    )
    expect(screen.getByRole('link', { name: /youtube @donkiwikawaii/i })).toHaveAttribute(
      'href',
      'https://www.youtube.com/@DonKiwiKawaii',
    )
    expect(screen.getByRole('link', { name: /instagram @donkiwikawaii/i })).toHaveAttribute(
      'href',
      'https://instagram.com/donkiwikawaii',
    )
  })

  it('el buscador rápido del inicio lleva a Proyectos con el filtro aplicado', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.type(screen.getByRole('searchbox'), 'vivero')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))

    expect(await screen.findByRole('heading', { name: 'Proyectos y repositorios' })).toBeInTheDocument()
    expect(screen.getByText('poo_vivero_bd')).toBeInTheDocument()
  })

  it('muestra 404 en rutas desconocidas', () => {
    renderAt('/no-existe')
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
  })
})

describe('Cursos, Proyectos, Material y Videos', () => {
  it('abre la página de un curso y permite cambiar pestañas y filtrar sus proyectos', async () => {
    const user = userEvent.setup()
    renderAt('/cursos/dsy1102')

    expect(screen.getByRole('heading', { level: 1, name: 'Desarrollo Orientado a Objetos' })).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: /proyectos/i }))
    await user.type(screen.getByRole('searchbox'), 'pokerap')
    expect(screen.getByText('poo_pokerap')).toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox'))
    await user.type(screen.getByRole('searchbox'), 'sin-coincidencias-xyz')
    expect(screen.getByText(/no hay repositorios/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Limpiar filtros' }))
    expect(screen.getByText('poo_vivero_bd')).toBeInTheDocument()
  })

  it('muestra 404 si el curso no existe', () => {
    renderAt('/cursos/curso-invalido')
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
  })

  it('filtra repositorios globales por asignatura, lenguaje y restablece filtros', async () => {
    const user = userEvent.setup()
    renderAt('/proyectos')

    await user.click(screen.getByRole('button', { name: 'RQY1101 · Requisitos / ISW' }))
    expect(screen.getByText('rqy1101-material')).toBeInTheDocument()
    expect(screen.queryByText('poo_vivero_bd')).not.toBeInTheDocument()

    await user.type(screen.getByRole('searchbox'), 'nada-que-exista-123')
    expect(screen.getByText('0 proyectos')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Restablecer filtros' }))
    expect(screen.getByText('poo_vivero_bd')).toBeInTheDocument()
  })

  it('muestra el material de apoyo y abre una guía Markdown interna', async () => {
    const user = userEvent.setup()
    renderAt('/material')

    expect(screen.getByRole('heading', { name: 'Material de apoyo' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'DSY1104 · Fullstack II' }))
    const readLinks = screen.getAllByRole('link', { name: 'Leer guía aquí' })
    await user.click(readLinks[0])

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /React \+ Vite \+ Vitest \+ Playwright/i,
      }),
    ).toBeInTheDocument()
    expect(await screen.findByRole('complementary', { name: 'Índice de la guía' })).toBeInTheDocument()
  })

  it('lista los videos de @DonKiwiKawaii, permite filtrar y activar el reproductor embebido', async () => {
    const user = userEvent.setup()
    renderAt('/videos')

    expect(screen.getByRole('heading', { name: 'Clases y talleres en video' })).toBeInTheDocument()
    await user.type(screen.getByRole('searchbox'), 'Hojas del Sur')
    const playButtons = screen.getAllByRole('button', { name: /reproducir/i })
    expect(playButtons.length).toBeGreaterThan(0)

    await user.click(playButtons[0])
    expect(screen.getByTitle(/Vivero Hojas del Sur/i)).toHaveAttribute(
      'src',
      expect.stringContaining('youtube-nocookie.com/embed/'),
    )
  })
})

describe('Pokédex (proyecto anexo)', () => {
  it('lista los Pokémon, pagina y normaliza páginas decimales', async () => {
    const user = userEvent.setup()
    renderAt('/pokedex?page=1.8')

    expect(screen.getByRole('status')).toHaveTextContent(/cargando/i)
    expect(await screen.findByText('Pikachu')).toBeInTheDocument()
    expect(screen.getByText('Página 1 de 2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Siguiente →' }))
    expect(await screen.findByText('Página 2 de 2')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '← Anterior' }))
    expect(await screen.findByText('Página 1 de 2')).toBeInTheDocument()
  })

  it('muestra aviso cuando se solicita una página fuera de rango', async () => {
    renderAt('/pokedex?page=99')
    expect(await screen.findByText(/No hay Pokémon en la página 99/i)).toBeInTheDocument()
  })

  it('busca un Pokémon y muestra su detalle con barra accesible', async () => {
    const user = userEvent.setup()
    renderAt('/pokedex')
    await user.type(screen.getByRole('searchbox'), 'Pikachu')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))

    expect(await screen.findByRole('heading', { name: 'Pikachu' })).toBeInTheDocument()
    expect(screen.getByText('electric')).toBeInTheDocument()
    expect(screen.getByText('0.4 m')).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Velocidad' })).toHaveAttribute('aria-valuenow', '90')
  })

  it('muestra un error si el Pokémon no existe', async () => {
    renderAt('/pokedex/missingno')
    expect(await screen.findByRole('alert')).toHaveTextContent('missingno')
  })
})
