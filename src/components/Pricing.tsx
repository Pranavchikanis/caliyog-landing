const plans = [
  {
    name: "Monthly",
    price: "₹6,000",
    period: "/month",
    features: [
      "Access to all batches",
      "Outdoor calisthenics",
      "Basic nutrition guidance",
    ],
    recommended: false,
    cta: "Start Monthly Plan",
  },
  {
    name: "Annual",
    price: "₹24,000",
    period: "/year",
    savings: "Save ₹48,000",
    features: [
      "Everything in Monthly",
      "Advanced HYROX programming",
      "1-on-1 goal setting session",
      "Caliyog community t-shirt",
    ],
    recommended: true,
    cta: "Secure Annual Slot",
  }
];

export default function Pricing() {
  const phoneNumber = "919999999999";
  
  return (
    <section id="pricing" className="w-full px-5 py-10 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-oswald font-bold uppercase text-white tracking-tighter">
          Batches & Pricing
        </h2>
        <p className="text-sm text-zinc-400">
          Morning: 6:00 AM – 9:00 AM <br/>
          Evening: 5:00 PM – 8:00 PM
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {plans.map((plan, i) => {
          const text = encodeURIComponent(`Hi, I have a question about the ${plan.price} plan`);
          const href = `https://wa.me/${phoneNumber}?text=${text}`;

          return (
            <div
              key={i}
              className={plan.recommended
                ? "bg-zinc-900 border-2 border-brand-yellow rounded-2xl p-6 flex flex-col gap-4 relative shadow-[0_0_15px_rgba(239,255,0,0.1)]"
                : "bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-4"}
            >
              {plan.recommended && (
                <div className="absolute -top-3 left-6 bg-brand-yellow text-zinc-950 text-xs font-bold uppercase px-3 py-1 rounded-full">
                  Best Value
                </div>
              )}
              
              <div className="flex flex-col">
                <h3 className="text-xl font-oswald uppercase text-white">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-oswald font-bold text-brand-yellow">{plan.price}</span>
                  <span className="text-sm text-zinc-400">{plan.period}</span>
                </div>
                {plan.savings && (
                  <span className="text-xs font-bold text-brand-orange mt-1">{plan.savings}</span>
                )}
              </div>

              <ul className="flex flex-col gap-2 mt-2">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-zinc-300">
                    <svg className="w-4 h-4 mt-0.5 text-brand-orange shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 h-12 bg-zinc-800 border border-zinc-700 text-white font-oswald font-bold text-lg uppercase tracking-tight rounded-md flex items-center justify-center active:scale-[0.98] transition-transform duration-75"
              >
                {plan.cta}
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
