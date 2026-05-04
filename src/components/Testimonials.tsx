const quotes = [
  { text: "Lost 5kg in my first month. The outdoor vibe is unbeatable.", author: "Rahul M." },
  { text: "Switched from a luxury AC gym. Never going back. This is real fitness.", author: "Sneha P." },
  { text: "HYROX training here is intense. The community pushes you.", author: "Amit D." },
];

export default function Testimonials() {
  return (
    <section className="w-full py-10 flex flex-col gap-6">
      <h2 className="text-3xl font-oswald font-bold uppercase text-white tracking-tighter px-5">
        The Community
      </h2>
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-6 px-5 hide-scrollbar w-full">
        {quotes.map((quote, i) => (
          <div key={i} className="snap-center min-w-[280px] bg-zinc-800 p-5 rounded-2xl border border-zinc-700/50 flex flex-col gap-3">
            <div className="flex gap-1 text-brand-yellow">
              {[...Array(5)].map((_, j) => (
                <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-sm text-zinc-300 italic leading-relaxed">
              "{quote.text}"
            </p>
            <p className="text-xs text-brand-orange font-bold uppercase tracking-wide">
              - {quote.author}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
