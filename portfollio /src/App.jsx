import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Background from './components/Background'
import { scrollToId } from './scrollToId'

function scrollToHash() {
  const id = window.location.hash.replace('#', '')
  if (!id) return
  scrollToId(id)
}

export default function App() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(scrollToHash)
    })
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', scrollToHash)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
