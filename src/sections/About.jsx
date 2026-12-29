import SectionHeading from '../components/SectionHeading.jsx'
const interests = ['Strong Analytical Foundation', 'Practical AI Experience', 'Problem-Solving Mindset', 'Continuous Learning']
export default function About() {
  return (
    <section id="about" className="bg-alt py-20"><div className="wrap grid gap-10 lg:grid-cols-2">
      <div>
        <SectionHeading title="About me" />
        <div className="space-y-4 leading-7 text-muted">
          <p>My background is in Mathematics (B.Sc.) from University of Kerala and Data Analytics (M.Sc.) with a specialization in Computational Science from Digital University of Kerala.</p>
          <p>Through internships at ICFOSS and Saasvaap Techies, I gained practical experience in developing AI-driven solutions and working with modern AI technologies.</p>
        </div>
      </div>
      <div>
        <h3 className="mb-4 font-semibold">What I Bring</h3>
        <ul className="grid gap-3 sm:grid-cols-2">{interests.map(i => <li key={i} className="card p-4 text-sm">{i}</li>)}</ul>
      </div>
    </div></section>
  )
}