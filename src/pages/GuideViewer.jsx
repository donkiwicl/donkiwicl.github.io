import { isValidElement, useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Link, useParams } from 'react-router'
import remarkGfm from 'remark-gfm'
import { ErrorMessage, Loading } from '../components/Status.jsx'
import { getGuideBySlug } from '../services/catalog.js'
import NotFound from './NotFound.jsx'

const GUIDE_LOADERS = {
  'guia-react-vitest-playwright': () => import('../../GUIA_INSTALACION.md?raw'),
  'guia-jasmine-karma': () => import('../../GUIA_INSTALACION_JASMINE_KARMA.md?raw'),
}

const GUIDE_FILE_ROUTES = {
  'GUIA_INSTALACION.md': '/material/guia-react-vitest-playwright',
  'GUIA_INSTALACION_JASMINE_KARMA.md': '/material/guia-jasmine-karma',
}

/** Genera un id compatible con los enlaces de ancla tipo GitHub Markdown. */
function slugifyHeading(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
}

function getNodeText(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(getNodeText).join('')
  if (isValidElement(node)) return getNodeText(node.props.children)
  return ''
}

/** Extrae los títulos H2 del Markdown (ignorando bloques de código) para el índice lateral. */
function extractToc(markdown) {
  const headings = []
  let inFence = false

  for (const line of markdown.split('\n')) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const match = line.match(/^##\s+(.+)$/)
    if (match) {
      const text = match[1].replace(/`/g, '').trim()
      headings.push({ text, id: slugifyHeading(text) })
    }
  }
  return headings
}

function scrollToSection(id) {
  const target = document.getElementById(id)
  if (target) target.scrollIntoView({ behavior: 'smooth' })
}

function Heading({ level, children }) {
  const id = slugifyHeading(getNodeText(children))
  const Tag = `h${level}`
  return <Tag id={id}>{children}</Tag>
}

function GuideLink({ href = '', children }) {
  if (href.startsWith('#')) {
    const id = href.slice(1)
    return (
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault()
          scrollToSection(id)
        }}
      >
        {children}
      </a>
    )
  }

  const normalized = href.replace(/^\.\//, '')
  if (GUIDE_FILE_ROUTES[normalized]) {
    return <Link to={GUIDE_FILE_ROUTES[normalized]}>{children}</Link>
  }

  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  }

  return <a href={href}>{children}</a>
}

const MARKDOWN_COMPONENTS = {
  h1: ({ children }) => <Heading level={2}>{children}</Heading>,
  h2: ({ children }) => <Heading level={2}>{children}</Heading>,
  h3: ({ children }) => <Heading level={3}>{children}</Heading>,
  h4: ({ children }) => <Heading level={4}>{children}</Heading>,
  a: GuideLink,
  table: ({ children }) => (
    <div className="prose-table-wrap">
      <table>{children}</table>
    </div>
  ),
}

export default function GuideViewer() {
  const { slug } = useParams()
  const guide = getGuideBySlug(slug)
  const loader = guide ? GUIDE_LOADERS[guide.slug] : null

  const [state, setState] = useState({ slug: null, content: '', error: null })

  useEffect(() => {
    if (!loader || !slug) return
    let cancelled = false

    loader()
      .then((mod) => {
        if (!cancelled) setState({ slug, content: mod.default, error: null })
      })
      .catch((error) => {
        if (!cancelled) setState({ slug, content: '', error })
      })

    return () => {
      cancelled = true
    }
  }, [loader, slug])

  if (!guide || !loader) return <NotFound />

  const isCurrent = state.slug === slug
  const loading = !isCurrent
  const content = isCurrent ? state.content : ''
  const error = isCurrent ? state.error : null
  const toc = content ? extractToc(content) : []

  return (
    <section>
      <Link to="/material" className="back-link">
        ← Volver a Material de apoyo
      </Link>

      <header className="page-header page-header__row">
        <div>
          <p className="eyebrow">
            {guide.course.toUpperCase()} · {guide.type}
          </p>
          <h1>{guide.title}</h1>
        </div>
        <a
          href={`https://github.com/donkiwicl/donkiwicl.github.io/blob/main/${guide.sourceFile}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn--sm btn--ghost"
        >
          Ver {guide.sourceFile} en GitHub ↗
        </a>
      </header>

      {loading && <Loading text="Cargando guía…" />}
      {error && <ErrorMessage error={error} />}

      {content && (
        <div className="guide-layout">
          <article className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN_COMPONENTS}>
              {content}
            </ReactMarkdown>
          </article>

          {toc.length > 0 && (
            <aside className="guide-toc" aria-label="Índice de la guía">
              <h2>En esta guía</h2>
              <ul>
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(item.id)
                      }}
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      )}
    </section>
  )
}
