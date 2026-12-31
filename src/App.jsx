import { useEffect, useState } from 'react'
import Home from './sections/Home.jsx'
import content from './sections/Content.jsx'
import { sections } from './data.js'

function startTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [theme, setTheme] = useState(startTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  return (
    <>
      <header>
        <nav aria-label="Main">
          <a href="#home">Home</a>
          {sections.map(s => <a key={s.id} href={'#' + s.id}>{s.title}</a>)}
        </nav>
        <button className="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </header>
      <main>
        <Home />
        {sections.map(s => {
          const Body = content[s.id]
          return (
            <section key={s.id} id={s.id} className="block">
              <h2>{s.title}</h2>
              {Body ? <Body /> : <p>This section is coming soon.</p>}
            </section>
          )
        })}
      </main>
      <footer>© {new Date().getFullYear()} Martin Luther Kwao</footer>
    </>
  )
}
