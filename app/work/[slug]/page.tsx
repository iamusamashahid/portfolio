import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projects } from "@/lib/projects";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.tagline };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="shell py-14 md:py-20">
      <Reveal>
        <Link
          href="/#work"
          className="mono inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
        >
          ← All work
        </Link>

        <div className="mt-8 max-w-3xl">
          <span className="kicker">
            {project.index} — {project.year}
          </span>
          <h1 className="mt-4 text-4xl leading-tight balance md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-ink-soft pretty">
            {project.tagline}
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4">
          {[
            ["Client", project.client],
            ["Role", project.role],
            ["Year", project.year],
            ["Stack", project.stack.slice(0, 3).join(", ")],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="mono text-[10px] uppercase tracking-widest text-muted">{k}</dt>
              <dd className="mt-1.5 text-sm text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal>
        <div className="mt-10 md:mt-14">
          <ProjectVisual visual={project.visual} className="mx-auto max-w-3xl" />
        </div>
      </Reveal>

      {/* Highlights */}
      <Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {project.highlights.map((h) => (
            <div
              key={h}
              className="rounded-xl border border-line bg-paper-2/50 px-5 py-4 text-sm text-ink"
            >
              {h}
            </div>
          ))}
        </div>
      </Reveal>

      {/* Body sections */}
      <div className="mx-auto mt-16 max-w-2xl space-y-14">
        {project.sections.map((section) => (
          <Reveal key={section.heading}>
            <section>
              <h2 className="text-2xl md:text-3xl">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink-soft pretty">
                {section.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      {/* Full stack list */}
      <Reveal>
        <div className="mx-auto mt-16 max-w-2xl border-t border-line pt-8">
          <p className="kicker mb-4">Built with</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="mono rounded-md border border-line px-3 py-1.5 text-xs text-ink-soft"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Next project */}
      <Reveal>
        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 rounded-2xl border border-line bg-paper-2/40 p-8 transition-colors hover:border-accent"
        >
          <div>
            <span className="kicker">Next project</span>
            <p className="mt-2 font-display text-2xl text-ink md:text-3xl">
              {next.title}
            </p>
          </div>
          <span className="text-2xl text-accent transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </Reveal>
    </article>
  );
}
