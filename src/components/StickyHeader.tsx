export default function StickyHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-[60px] bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 flex items-center justify-between px-5 transition-shadow">
      <div className="font-oswald font-bold text-2xl tracking-tighter text-white uppercase">
        Caliyog
      </div>
      <a
        href="#pricing"
        className="text-sm font-bold text-brand-yellow uppercase tracking-tight active:scale-95 transition-transform"
      >
        View Pricing
      </a>
    </header>
  );
}
