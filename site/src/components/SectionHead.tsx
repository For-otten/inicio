interface SectionHeadProps {
  id: string
  label?: string
  title: string
  note?: string
}

export function SectionHead({ id, label, title, note }: SectionHeadProps) {
  return (
    <header className="section-head">
      {label && <p className="meta mb-2">{label}</p>}
      <h2 id={id} className="section-title max-w-2xl text-balance">
        {title}
      </h2>
      {note && <p className="mt-2 text-sm text-muted">{note}</p>}
    </header>
  )
}
