const features = [
  {
    title: "Outdoor Training",
    desc: "Train in the fresh air. No more stuffy, crowded AC gym floors.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    )
  },
  {
    title: "Calisthenics & HYROX",
    desc: "Build functional, real-world strength using your own bodyweight.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    title: "Community Driven",
    desc: "Join a supportive tribe that pushes you to your absolute limits.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  }
];

export default function WhyUs() {
  return (
    <section className="w-full px-5 py-10 flex flex-col gap-6">
      <h2 className="text-3xl font-oswald font-bold uppercase text-white tracking-tighter">
        Why Choose Us
      </h2>
      <div className="flex flex-col gap-4">
        {features.map((feature, i) => (
          <div key={i} className="w-full bg-zinc-900 rounded-2xl p-6 flex flex-col gap-3 border border-zinc-800/50">
            <div className="w-12 h-12 rounded-full bg-zinc-800 text-brand-yellow flex items-center justify-center">
              {feature.icon}
            </div>
            <h3 className="text-xl font-oswald uppercase text-white">
              {feature.title}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
