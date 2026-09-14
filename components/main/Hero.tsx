import { profile, stack } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-40 sm:px-8 sm:pt-48">
      <p className="font-mono text-xs tracking-widest text-muted-light">
        {profile.role}
      </p>

      <h1 className="mt-4 max-w-3xl text-balance font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tightest text-charcoal sm:text-6xl md:text-7xl">
        Maulidin Mahdi builds web systems that ship.
      </h1>

      <p className="mt-6 max-w-xl text-balance font-body text-lg leading-relaxed text-muted-light">
        {profile.tagline}
      </p>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
        {stack.map((item) => (
          <span
            key={item.name}
            className="font-mono text-xs tracking-wide text-charcoal/80"
          >
            {item.name}
          </span>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-6">
        <a
          href="#projects"
          className="border border-charcoal px-6 py-3 font-body text-sm font-medium text-charcoal transition-colors hover:bg-charcoal hover:text-paper"
        >
          View projects
        </a>
        <a
          href="#contact"
          className="font-body text-sm font-medium text-charcoal underline decoration-line-light decoration-2 underline-offset-4 transition-colors hover:decoration-amber"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
