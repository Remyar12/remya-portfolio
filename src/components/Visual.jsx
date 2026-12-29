import { Database, Mic, Tags, Cpu, FileSearch, AudioLines, MessageSquareText } from 'lucide-react'
const icons = { database: Database, mic: Mic, tags: Tags, search: FileSearch, audio: AudioLines, chat: MessageSquareText }
export default function Visual({ project, src = project.image, label = `${project.title} illustration` }) {
  const Icon = icons[project.icon] || Cpu
  if (src) return <img src={src} alt={label} className="aspect-video w-full object-cover" />
  return (
    <div role="img" aria-label={label} className="flex aspect-video w-full items-center justify-center gap-3 bg-alt">
      <span className="h-px w-12 bg-line" />
      <span className="rounded-xl border border-accent/40 p-4 text-accent"><Icon size={32} /></span>
      <span className="h-px w-12 bg-line" />
    </div>
  )
}
