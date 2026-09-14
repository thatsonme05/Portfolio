import { stack } from "@/data/portfolio";

export default function Skills() {
  return (
    <section className="border-t border-line-light bg-white/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
          What I build with
        </h2>
        <p className="mt-3 max-w-md font-body text-muted-light">
          Platforms and frameworks I use day to day, depending on what the
          project actually needs.
        </p>

        <div className="mt-10 divide-y divide-line-light border-y border-line-light">
          {stack.map((item) => (
            <div
              key={item.name}
              className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:py-6"
            >
              <h3 className="font-display text-xl font-medium text-charcoal sm:text-2xl">
                {item.name}
              </h3>
              <p className="font-body text-sm text-muted-light sm:max-w-sm sm:text-right">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
