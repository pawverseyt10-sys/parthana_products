const benefits = [
  {
    title: "Island grown",
    titleSi: "දිවයිනේ වවන ලද",
    copy: "Spices and flours selected from Sri Lankan kitchens, not imported blends.",
    icon: "leaf",
  },
  {
    title: "No artificial colour",
    titleSi: "කෘතිම වර්ණ නැත",
    copy: "Colour comes from the ingredient itself: chilli, turmeric, and roasted spice.",
    icon: "drop",
  },
  {
    title: "Packed to stay fresh",
    titleSi: "නැවුම් බව රැකේ",
    copy: "Sealed packs sized for home use, from 100g jars of spice to 1kg flour.",
    icon: "seal",
  },
  {
    title: "WhatsApp orders",
    titleSi: "WhatsApp ඇණවුම්",
    copy: "Send your name, address, and pack list. We confirm the order in the same chat.",
    icon: "chat",
  },
] as const;

export function Benefits() {
  return (
    <section id="benefits" className="bg-paper py-14 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight text-deep">Why Parthana</h2>
        <p className="mt-1 text-ink/70" lang="si">
          පාර්තන තෝරා ගන්නේ ඇයි
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="rounded-3xl border border-line bg-cream p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand text-gold">
                <BenefitIcon name={benefit.icon} />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-deep">{benefit.title}</h3>
              <p className="text-sm text-ink/65" lang="si">
                {benefit.titleSi}
              </p>
              <p className="mt-3 text-sm leading-6 text-ink/80">{benefit.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitIcon({ name }: { name: (typeof benefits)[number]["icon"] }) {
  if (name === "drop") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11Z" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  }
  if (name === "seal") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.7" />
        <path d="m8.5 12 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "chat") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 16.5 4 20l3.6-1.2A8 8 0 1 0 5 16.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 18c6-.6 12-7 13.5-14C12 5.2 6.5 11 5 18Z" fill="currentColor" />
    </svg>
  );
}
