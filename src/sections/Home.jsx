import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, ArrowRight } from 'lucide-react'
import SocialLinks from '../components/SocialLinks.jsx'
import { profile } from '../data/profile.js'

export default function Home() {
  // The photo is shown only if it is set in profile.js AND the file actually loads.
  const [photoFailed, setPhotoFailed] = useState(false)
  const showPhoto = Boolean(profile.photo) && !photoFailed

  return (
    <section id="home" className={`wrap py-16 md:py-28 ${showPhoto ? 'grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]' : ''}`}>
      <div className="max-w-3xl">
        <div>
          <p className="text-xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-accent">{profile.role}</p>
        </div>
        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Building Intelligent Solutions with AI.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">Hi, I'm Remya, an AI/ML Engineer passionate about building intelligent applications using Machine Learning, Large Language Models, Retrieval-Augmented Generation, NLP and AI Agents.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/#projects" className="btn-primary">Explore Projects <ArrowRight size={16} /></Link>
          <a href={profile.resume} download="Remya_CR_Resume.pdf" className="btn-ghost">Download Resume <Download size={16} /></a>
        </div>
        <div className="mt-6"><SocialLinks /></div>
      </div>
      {showPhoto && (
        <img
          src={profile.photo}
          alt="Portrait of Remya C R"
          onError={() => setPhotoFailed(true)}
          className="mx-auto h-auto w-full max-w-sm object-contain lg:max-w-md"
        />
      )}
    </section>
  )
}
