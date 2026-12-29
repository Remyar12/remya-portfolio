import { ExternalLink } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { education, certifications } from '../data/profile.js'
export default function Education() {
  return (
    <section id="education" className="bg-alt py-20"><div className="wrap grid gap-12 lg:grid-cols-2">
      <div>
        <SectionHeading title="Education" />
        <ul className="space-y-4">{education.map(e => <li key={e.title} className="card p-6"><h3 className="font-semibold">{e.title}</h3><p className="mt-2 text-sm text-muted">{e.org}, {e.year}</p></li>)}</ul>
      </div>
      <div id="certifications">
        <SectionHeading title="Certifications" />
        <ul className="space-y-4">
          {certifications.map(c => (
            <li key={c.title} className="card p-5">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.org}</p>
              {c.url && (
                <a href={c.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                  View certificate <ExternalLink size={14} />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div></section>
  )
}
