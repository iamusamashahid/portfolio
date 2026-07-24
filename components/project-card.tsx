import Link from "next/link";
import { ProjectVisual } from "./project-visual";
import type { Project } from "@/lib/projects";

export function FeatureCard({
  project,
  flip = false,
}: {
  project: Project;
  flip?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid items-center gap-8 md:grid-cols-2 md:gap-14"
    >
      <div className={flip ? "md:order-2" : ""}>
        <ProjectVisual
          visual={project.visual}
          className="transition-transform duration-500 group-hover:-translate-y-1"
        />
      </div>
      <div className={flip ? "md:order-1" : ""}>
        <span className="kicker">
          {project.index} — {project.year}
        </span>
        <h3 className="mt-3 text-3xl md:text-4xl">{project.title}</h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft pretty">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm text-muted">{project.role}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 5).map((s) => (
            <span
              key={s}
              className="mono rounded-md border border-line px-2.5 py-1 text-[11px] text-ink-soft"
            >
              {s}
            </span>
          ))}
        </div>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
          View case study
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

export function MiniCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex h-full flex-col rounded-xl border border-line bg-paper-2/50 p-6 transition-colors hover:border-accent"
    >
      <span className="kicker">
        {project.index} — {project.year}
      </span>
      <h3 className="mt-3 text-2xl">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft pretty">
        {project.tagline}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.slice(0, 4).map((s) => (
          <span
            key={s}
            className="mono rounded-md border border-line px-2 py-0.5 text-[11px] text-muted"
          >
            {s}
          </span>
        ))}
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent">
        Read more
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
