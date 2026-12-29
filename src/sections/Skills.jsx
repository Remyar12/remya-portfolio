import SectionHeading from '../components/SectionHeading.jsx'
import { skills } from '../data/profile.js'
export default function Skills() {
  return (
    <section id="skills" className="wrap py-20">
      <SectionHeading title="Technical skills" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group} className="card p-6">
            <h3 className="mb-4 font-semibold text-accent">{group}</h3>
            <ul className="flex flex-wrap gap-2">{list.map(s => <li key={s} className="tag">{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
