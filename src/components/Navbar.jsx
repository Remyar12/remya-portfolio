import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
const links = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav aria-label="Main" className="sticky top-0 z-20 border-b border-line/60 bg-base/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Link to="/#home" onClick={() => setOpen(false)} className="font-bold">Remya C R</Link>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-1 border-b border-line bg-alt p-4 md:static md:flex md:flex-row md:gap-7 md:border-0 md:bg-transparent md:p-0`}>
          {links.map(l => <li key={l}><Link to={`/#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-2 text-sm text-muted hover:text-accent">{l}</Link></li>)}
        </ul>
      </div>
    </nav>
  )
}
