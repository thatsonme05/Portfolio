import { education, experience } from "@/data/portfolio";

export default function Timeline() {
  return (
    <section className="border-t border-line-light">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
              Experience
            </h2>
            <ul className="mt-8 space-y-6">
              {experience.map((role, i) => (
                <li
                  key={i}
                  className="border-b border-line-light pb-6 last:border-b-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-body text-base font-semibold text-charcoal">
                      {role.role}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-muted-light">
                      {role.period}
                    </span>
                  </div>
                  <p className="mt-1 font-body text-sm text-muted-light">
                    {role.org} — {role.type}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
              Education
            </h2>
            <ul className="mt-8 space-y-6">
              {education.map((edu, i) => (
                <li
                  key={i}
                  className="border-b border-line-light pb-6 last:border-b-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-body text-base font-semibold text-charcoal">
                      {edu.school}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-muted-light">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 font-body text-sm text-muted-light">
                    {edu.program}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
