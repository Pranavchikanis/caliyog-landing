export default function Footer() {
  return (
    <footer className="w-full px-5 py-12 flex flex-col gap-6 border-t border-zinc-900 mt-10">
      <div className="flex flex-col gap-2">
        <h2 className="font-oswald font-bold text-3xl tracking-tighter text-white uppercase">
          Caliyog
        </h2>
        <p className="text-zinc-400 text-sm">
          Sangli's premier outdoor fitness community.
        </p>
      </div>

      <a
        href="https://maps.google.com/?q=Sangli+Maharashtra"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-brand-orange text-sm font-bold uppercase tracking-wide min-h-[48px] active:scale-95 transition-transform w-fit"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Open in Google Maps
      </a>

      <div className="text-zinc-600 text-xs mt-4">
        &copy; {new Date().getFullYear()} Caliyog Fitness Club. All rights reserved.
      </div>
    </footer>
  );
}
