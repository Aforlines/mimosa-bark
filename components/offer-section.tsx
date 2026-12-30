import { Truck } from 'lucide-react'
import { CopyCode } from './copy-code'

export function OfferSection() {
  return (
    <section id="offer" aria-labelledby="offer-title" className="relative overflow-hidden border-t border-border">
      <div aria-hidden="true" className="bg-paisley absolute inset-0 opacity-15" />
      <div className="relative mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-5 md:py-28">
        <div className="flex flex-col items-start gap-6 rounded-lg bg-primary p-8 text-primary-foreground md:col-span-3 md:p-12">
          <p className="text-sm uppercase tracking-[0.3em]">Current offer</p>
          <h2 id="offer-title" className="font-serif text-5xl font-semibold leading-none text-balance md:text-6xl">
            15% off your order
          </h2>
          <p className="max-w-md text-lg leading-relaxed">
            Enter this code at checkout to take 15% off.
          </p>
          <CopyCode code="SAVE15" />
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-8 md:col-span-2 md:p-10">
          <Truck aria-hidden="true" className="size-8 text-accent" />
          <div className="flex flex-col gap-3">
            <h3 className="font-serif text-3xl font-semibold">Free shipping</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Every order ships free within the contiguous United States.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
