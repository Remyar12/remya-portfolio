import SectionHeading from '../components/SectionHeading.jsx'
import { experience } from '../data/profile.js'
export default function Experience() {
  return (
    <section id="experience" className="wrap py-20">
      <SectionHeading title="Experience" />
      <ol className="max-w-3xl space-y-10 border-l border-line pl-6">
        {experience.map(e => (
          <li key={e.org} className="relative">
            <span className="absolute -left-[30px] top-2 h-3 w-3 rounded-full bg-accent" />
            <h3 className="text-lg font-semibold">{e.role}, {e.org}</h3>
            <p className="mt-1 text-sm text-accent">{e.period}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">{e.points.map(p => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
