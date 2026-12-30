const links = [
  { href: '#uses', label: 'Uses' },
  { href: '#offer', label: 'Offer' },
  { href: '#policies', label: 'Policies' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3"
      >
        <a
          href="#top"
          className="whitespace-nowrap font-serif text-lg font-semibold tracking-wide text-foreground sm:text-xl"
        >
          Mimosa Bark <span className="text-accent">USA</span>
        </a>
        <ul className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground sm:gap-5 sm:text-sm sm:tracking-[0.18em]">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-sm transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
