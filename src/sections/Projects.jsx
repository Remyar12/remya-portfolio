import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'
export default function Projects() {
  return (
    <section id="projects" className="bg-alt py-20"><div className="wrap">
      <SectionHeading title="Projects" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map(p => <ProjectCard key={p.slug} project={p} />)}</div>
    </div></section>
  )
}