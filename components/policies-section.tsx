import { Ban, Receipt, RotateCcw } from 'lucide-react'
import { SectionHeading } from './section-heading'

const policies = [
  {
    icon: Receipt,
    title: 'All sales are final',
    body: 'Please review your order carefully before purchasing. We do not accept returns or offer refunds, except as noted below.',
  },
  {
    icon: RotateCcw,
    title: 'Full refunds: LA, AK & HI',
    body: 'Orders for Louisiana, Alaska, and Hawaii receive a full refund.',
  },
  {
    icon: Ban,
    title: 'We never ship to Louisiana',
    body: 'We do not ship to Louisiana under any circumstances.',
  },
]

export function PoliciesSection() {
  return (
    <section id="policies" aria-labelledby="policies-title" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:py-28">
        <SectionHeading
          id="policies-title"
          eyebrow="Policies"
          title="Clear terms, stated plainly"
        />

        <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {policies.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-4 bg-card p-7 md:p-8">
              <Icon aria-hidden="true" className="size-7 text-accent" />
              <h3 className="font-serif text-2xl font-semibold leading-snug md:text-3xl">{title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>

        <p className="text-muted-foreground leading-relaxed">
          Free shipping applies to the contiguous United States. Code SAVE15 is applied at checkout.
        </p>
      </div>
    </section>
  )
}
