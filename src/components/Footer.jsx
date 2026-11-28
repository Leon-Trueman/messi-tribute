export default function Footer() {
  return (
    <footer className="surface-blau">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-xs text-fg">
          Fan tribute. Not affiliated with Lionel Messi, any club, federation, or sponsor.
        </p>
        <a href="#top" className="inline-flex min-h-6 items-center py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
