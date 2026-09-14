import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import ProjectGallery from "./ProjectGallery";

export default function Projects() {
  return (
    <section id="projects" className="bg-ink">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold text-paper sm:text-3xl">
            Selected projects
          </h2>
          <span className="font-mono text-[11px] text-muted-dark">
            {projects.length} shown
          </span>
        </div>
        <p className="mt-3 max-w-md font-body text-muted-dark">
          A cross-section of stores, dashboards and booking systems shipped
          for real clients.
        </p>

        <div className="mt-16 space-y-20 sm:space-y-28">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="grid gap-8 md:grid-cols-2 md:gap-14"
            >
              <div
                className={
                  project.layout === "right" ? "md:order-2" : "md:order-1"
                }
              >
                <ProjectGallery
                  images={project.images}
                  alt={project.title}
                  url={project.url}
                />
              </div>

              <div
                className={`flex flex-col justify-center ${
                  project.layout === "right" ? "md:order-1" : "md:order-2"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm text-muted-dark">
                    {project.number}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="border border-line-dark px-2.5 py-1 font-mono text-[11px] text-muted-dark">
                      {project.category}
                    </span>
                    <span className="border border-line-dark px-2.5 py-1 font-mono text-[11px] text-amber">
                      {project.stackTag}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-paper sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-md text-balance font-body leading-relaxed text-muted-dark">
                  {project.description}
                </p>

                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex w-fit items-center gap-1.5 border-b border-line-dark pb-1 font-mono text-xs text-paper transition-colors hover:border-amber hover:text-amber"
                  >
                    {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
