import { profile } from "@/data/portfolio";

const statusFields = [
  { label: "Role", value: profile.role },
  { label: "Based in", value: profile.location },
  { label: "Focus", value: profile.focus },
  { label: "Available", value: profile.availability },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line-light">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 md:grid-cols-[minmax(0,280px)_1fr] md:gap-16">
          <div className="border border-line-light bg-white/40 p-6">
            <p className="font-mono text-[11px] tracking-widest text-muted-light">
              STATUS
            </p>
            <dl className="mt-5 space-y-4">
              {statusFields.map((field) => (
                <div key={field.label}>
                  <dt className="font-mono text-[11px] text-muted-light">
                    {field.label}
                  </dt>
                  <dd className="mt-1 font-body text-sm text-charcoal">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
              About
            </h2>
            <div className="mt-6 max-w-2xl space-y-5">
              {profile.bio.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-balance font-body leading-relaxed text-muted-light"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
