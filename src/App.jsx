import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Writing from './components/Writing'
import Projects from './components/Projects'
import Now from './components/Now'
import Footer from './components/Footer'
import { useSunTheme } from './hooks/useSunTheme'
import { unlockProjects } from './lib/projectsLock'

// Remembers the passphrase for this browser tab only, so the projects stay
// open while someone browses but are locked again in a new session.
const PASSPHRASE_KEY = 'dk-projects-passphrase'

function App() {
  useSunTheme()
  const [projects, setProjects] = useState(null)

  const handleUnlock = useCallback(async (phrase) => {
    const data = await unlockProjects(phrase)
    setProjects(data)
    try {
      sessionStorage.setItem(PASSPHRASE_KEY, phrase)
    } catch {
      // Storage can be unavailable (private browsing); the page still works.
    }
  }, [])

  useEffect(() => {
    let saved = null
    try {
      saved = sessionStorage.getItem(PASSPHRASE_KEY)
    } catch {
      return
    }
    if (!saved) return
    unlockProjects(saved)
      .then(setProjects)
      .catch(() => {
        try {
          sessionStorage.removeItem(PASSPHRASE_KEY)
        } catch {
          // ignore
        }
      })
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal:not(.visible)')
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [projects])

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects projects={projects} onUnlock={handleUnlock} />
        <Now projects={projects} />
        <Writing />
      </main>
      <Footer />
    </div>
  )
}

export default App
