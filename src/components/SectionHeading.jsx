export default function SectionHeading({ title, text }) {
  return (
    <header className="mb-10 max-w-2xl">
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
      {text && <p className="mt-3 text-muted">{text}</p>}
    </header>
  )
}
