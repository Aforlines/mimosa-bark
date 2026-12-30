export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div aria-hidden="true" className="bg-paisley absolute inset-0 opacity-10" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-12 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex flex-col items-center gap-1 md:flex-row md:items-baseline md:gap-3">
          <p className="font-serif text-2xl font-semibold">
            Mimosa Bark <span className="text-accent">USA</span>
          </p>
          <p className="font-serif text-lg italic text-muted-foreground">From root to color.</p>
        </div>
        <p className="text-muted-foreground">
          mimosabarkusa.org &middot; Sold for natural dye and soap-making use.
        </p>
      </div>
    </footer>
  )
}
