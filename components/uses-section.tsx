import { Droplets, Sparkles } from 'lucide-react'
import { SectionHeading } from './section-heading'

const uses = [
  {
    icon: Droplets,
    title: 'Natural Dye',
    body: 'Rich in natural tannins, the bark yields a range of plum, mauve, burgundy, and chocolate-brown tones. Results shift with fiber, mordant, and dye-bath strength.',
    points: [
      'Works beautifully on cotton, linen, wool, and silk',
      'Mordant-friendly for deeper, longer-lasting color',
      'Layer and overdye for complex, earthy palettes',
    ],
  },
  {
    icon: Sparkles,
    title: 'Soap Making',
    body: 'Ground or powdered, the bark adds warm natural color and gentle texture to handmade bars, from cold process to melt-and-pour.',
    points: [
      'Infuse into oils for a soft, even tint',
      'Add powder at trace for speckled, rustic bars',
      'A plant-based alternative to synthetic colorants',
    ],
  },
]

export function UsesSection() {
  return (
    <section id="uses" aria-labelledby="uses-title" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:py-28">
        <SectionHeading
          id="uses-title"
          eyebrow="What it's used for"
          title="Two crafts, one root"
          intro="Our root bark is sold for craft use: coloring natural fibers and making handmade soap."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {uses.map(({ icon: Icon, title, body, points }) => (
            <article
              key={title}
              className="flex flex-col gap-5 rounded-lg border border-border bg-card p-7 md:p-9"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="font-serif text-3xl font-semibold">{title}</h3>
              </div>
              <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{body}</p>
              <ul className="flex flex-col gap-3 border-t border-border pt-5">
                {points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
