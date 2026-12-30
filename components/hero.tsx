import Image from 'next/image'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-paisley absolute inset-0 opacity-25" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--background)_0%,color-mix(in_oklab,var(--background)_70%,transparent)_45%,transparent_80%)]"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-5 pt-16 pb-20 text-center md:pt-20 md:pb-28">
        <div className="rise relative size-64 sm:size-80 md:size-96">
          <Image
            src="/images/calumbi-medallion.png"
            alt="Calumbi medallion: a flowering mimosa branch framed by rings of paisley ornament"
            fill
            priority
            sizes="(min-width: 768px) 384px, (min-width: 640px) 320px, 256px"
            className="rounded-full object-cover"
          />
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="rise rise-2 text-sm uppercase tracking-[0.3em] text-accent">
            Natural Root Bark &middot; Dye &amp; Soap
          </p>
          <h1
            id="hero-title"
            className="rise rise-2 font-serif text-5xl font-semibold leading-none text-balance sm:text-6xl md:text-7xl"
          >
            Mimosa Bark USA
          </h1>
          <p className="rise rise-3 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Hand-selected root bark for botanical dyers and soap makers. Deep plums, warm browns, and
            rich, earthy bars&mdash;straight from the root.
          </p>
        </div>

        <div className="rise rise-4 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#offer"
            className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Save 15% with SAVE15
          </a>
          <a
            href="#policies"
            className="rounded-md border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Read our policies
          </a>
        </div>
      </div>
    </section>
  )
}
