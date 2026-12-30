type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  intro?: string
}

export function SectionHeading({ id, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p className="text-sm uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 id={id} className="font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl">
        {title}
      </h2>
      {intro ? (
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{intro}</p>
      ) : null}
    </div>
  )
}
