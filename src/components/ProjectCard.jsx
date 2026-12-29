import { Github } from 'lucide-react'
import Visual from './Visual.jsx'
export default function ProjectCard({ project: p }) {
  return (
    <article className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-accent/60">
      <Visual project={p} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{p.summary}</p>
        <ul className="my-5 flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="tag">{t}</li>)}</ul>
        {p.github && (
          <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost mt-auto w-full justify-center" aria-label={`View ${p.title} on GitHub`}>
            <Github size={16} /> View on GitHub
          </a>
        )}
      </div>
    </article>
  )
}