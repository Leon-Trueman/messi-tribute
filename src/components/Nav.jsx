const LINKS = [
  { href: '#career', label: 'Career' },
  { href: '#trophies', label: 'Trophies' },
  { href: '#shotmap', label: 'Shot map' },
  { href: '#sources', label: 'Sources' },
];

export default function Nav() {
  return (
    <>
      <a
        href="#career"
        className="fixed left-3 top-3 z-[60] -translate-y-20 bg-chalk px-3 py-2 font-mono text-sm text-night focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-night/85 backdrop-blur">
        <nav aria-label="Sections" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a href="#top" className="display text-2xl text-chalk" aria-label="LM10, back to top">
            LM<span className="text-blau-light">10</span>
          </a>
          <ul className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] sm:gap-6 sm:text-xs">
            {LINKS.map((l) => (
              <li key={l.href} className={l.href === '#sources' ? 'hidden xs:block' : ''}>
                <a href={l.href} className="text-mute transition-colors hover:text-blau-light">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
