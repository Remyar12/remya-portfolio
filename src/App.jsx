import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './sections/Home.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Education from './sections/Education.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
    if (pathname === '/') document.title = 'Remya C R | AI/ML Engineer'
  }, [pathname, hash, key])
  const home = <><Home /><About /><Skills /><Projects /><Experience /><Education /><Contact /></>
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={home} />
          <Route path="*" element={home} />
        </Routes>
      </main>
    </>
  )
}
