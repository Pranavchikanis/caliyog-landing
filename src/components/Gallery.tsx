export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=400&auto=format&fit=crop"
  ];

  return (
    <section className="w-full py-10 flex flex-col gap-6">
      <h2 className="text-3xl font-oswald font-bold uppercase text-white tracking-tighter px-5">
        Action
      </h2>
      <div className="grid grid-cols-2 gap-1 w-full">
        {images.map((src, i) => (
          <div key={i} className="aspect-square bg-zinc-900">
            <img
              src={src}
              alt="Caliyog Action"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover filter contrast-125 grayscale-[20%]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
