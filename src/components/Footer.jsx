export default function Footer() {
  return (
    <footer className="border-t border-line bg-night-2">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-xs text-chalk">
          Fan tribute. Not affiliated with Lionel Messi, any club, federation, or sponsor.
        </p>
        <a href="#top" className="font-mono text-xs uppercase tracking-[0.15em] text-mute hover:text-blau-light">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
