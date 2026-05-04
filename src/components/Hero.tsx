export default function Hero() {
  const phoneNumber = "919999999999";
  const text = encodeURIComponent("Hi, I want to join the next Caliyog batch");
  const href = `https://wa.me/${phoneNumber}?text=${text}`;

  return (
    <section className="relative w-full h-[85vh] flex flex-col justify-end pb-12 mb-16 mt-[60px]">
      <div className="absolute inset-0 w-full h-full bg-zinc-900 z-0">
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center filter contrast-125 saturate-50 opacity-80" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent z-10" />
      
      <div className="relative z-20 flex flex-col gap-3 px-5">
        <h1 className="text-5xl font-oswald font-bold uppercase text-white tracking-tighter leading-[0.9]">
          Transform Your Body.<br/>Join The Community.
        </h1>
        <p className="text-zinc-300 font-medium tracking-normal leading-relaxed text-base max-w-[280px]">
          Sangli's premier outdoor fitness, calisthenics, and HYROX experience. Stop using machines. Become one.
        </p>
        
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 h-14 bg-brand-yellow text-zinc-950 font-oswald font-bold text-xl uppercase tracking-tight rounded-md flex items-center justify-center shadow-[0_0_20px_rgba(239,255,0,0.2)] active:scale-[0.98] transition-transform duration-75"
        >
          Secure Your Slot
        </a>
      </div>
    </section>
  );
}
