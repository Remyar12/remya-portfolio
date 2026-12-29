import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile.js'
const items = [
  [Github, 'GitHub', profile.github, 'github.com/Remyar12'],
  [Linkedin, 'LinkedIn', profile.linkedin, 'linkedin.com/in/remyacr2002'],
  [Mail, 'Email', `mailto:${profile.email}`, profile.email],
]
export default function SocialLinks({ detailed }) {
  return (
    <ul className={detailed ? 'grid gap-4 md:grid-cols-3' : 'flex gap-3'}>
      {items.map(([Icon, label, href, text]) => (
        <li key={label} className="min-w-0">
          <a href={href} aria-label={`${label}: ${text}`} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
             className={`flex items-center gap-3 hover:text-accent ${detailed ? 'card p-5 hover:border-accent' : 'rounded-lg border border-line p-3'}`}>
            <Icon size={20} className="shrink-0" />
            {detailed && <span className="min-w-0"><span className="block font-semibold">{label}</span><span className="block break-all text-sm text-muted">{text}</span></span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
