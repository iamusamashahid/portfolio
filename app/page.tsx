import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { FeatureCard, MiniCard } from "@/components/project-card";
import { featuredProjects, projects } from "@/lib/projects";
import { CONTACT } from "@/lib/site";

const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["Angular", "React", "Next.js", "TypeScript", "RxAngular", "React Query", "AG Grid", "Tailwind CSS", "Storybook"],
  },
  {
    group: "Backend & APIs",
    items: ["Node.js", "NestJS", "Python", "Odoo", "Express", "REST", "WebSockets"],
  },
  {
    group: "Cloud, Data & Integrations",
    items: ["AWS (Lambda, Amplify, S3, ECS)", "PostgreSQL", "MongoDB", "Stripe", "OAuth2 / OIDC", "Web3", "Git"],
  },
  {
    group: "AI / Voice",
    items: ["Text-to-Speech", "OpenAI", "Google Cloud", "AWS Polly", "ElevenLabs", "Deepgram"],
  },
  {
    group: "Ways of working",
    items: ["AI-assisted development", "Claude Code", "Structured code review", "Design systems", "Agile / Scrum"],
  },
];

const SERVICES: { title: string; body: string }[] = [
  {
    title: "Contract development",
    body: "Build features, an MVP, or ship a full product in React/Next.js, Angular, or Node/NestJS.",
  },
  {
    title: "Part-time engagements",
    body: "Join your team for a few focused hours a week as a senior pair of hands.",
  },
  {
    title: "Code review & architecture",
    body: "A careful review before you ship, or help deciding how to structure something.",
  },
  {
    title: "Mentoring",
    body: "One-to-one sessions for engineers levelling up on modern full-stack work.",
  },
];

const miniProjects = projects.filter((p) => !p.featured);

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="shell relative pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
          <div>
            <Reveal>
              <span className="kicker">Principal Software Engineer · Remote</span>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-6 text-[2.7rem] leading-[1.05] balance md:text-[4.2rem]">
                I build full-stack products and own them front to back.
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft pretty">
                I&rsquo;m Usama, a software engineer with 8 years across the stack:
                design systems and React/Next.js and Angular on the front end, Node,
                NestJS and Python on the back, plus the cloud they run on.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="#work"
                  className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
                >
                  View selected work
                </Link>
                <Link
                  href="#contact"
                  className="rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Get in touch
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={220}>
            <div className="relative mx-auto max-w-[260px] md:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-paper-2">
                <Image
                  src="/headshot.jpg"
                  alt="Muhammad Usama Shahid"
                  fill
                  priority
                  sizes="(max-width: 768px) 260px, 380px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -right-3 -top-3 -z-10 h-16 w-16 rounded-xl border border-accent/40" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work" className="shell scroll-mt-24 py-16 md:py-24">
        <SectionHeading index="01 / Selected Work" title="Case studies" />
        <div className="flex flex-col gap-20 md:gap-28">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug}>
              <FeatureCard project={p} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        {miniProjects.length > 0 && (
          <div className="mt-20 md:mt-28">
            <p className="kicker mb-8">Also worked on</p>
            <div className="grid gap-6 md:grid-cols-2">
              {miniProjects.map((p) => (
                <Reveal key={p.slug} className="h-full">
                  <MiniCard project={p} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="shell scroll-mt-24 py-16 md:py-24">
        <SectionHeading index="02 / About" title="A bit about me" />
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="space-y-5 text-lg leading-relaxed text-ink-soft pretty">
              <p>
                I started out fixing bugs on a real-device testing platform and grew
                into owning whole products. Along the way I&rsquo;ve worked at a
                mobile-testing company and a services firm, on everything from NFT
                platforms to a community-solar member portal.
              </p>
              <p>
                What I enjoy most is taking something from a rough idea to a
                well-built, maintainable product. That means designing the system,
                making the architectural calls, and sweating the details that make
                software feel solid: clean code, good performance, and interfaces that
                hold together.
              </p>
              <p>
                I lean on AI-assisted development (Claude&nbsp;Code) across my projects
                to move faster, but I keep a tight loop around it: a structured review
                of what the AI produces, then a manual pass before anything ships. The
                speed helps; the review is what keeps the quality where it needs to be.
              </p>
              <p>
                I work remotely for a US-based company and I&rsquo;m open to remote
                roles.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <dl className="space-y-4 rounded-xl border border-line bg-paper-2/50 p-6 text-sm">
              {[
                ["Role", "Principal Software Engineer"],
                ["Experience", "8 years"],
                ["Based in", "Lahore, Pakistan"],
                ["Availability", "Open to remote"],
                ["Focus", "Full-stack · design systems"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between gap-4 border-b border-line-soft pb-3 last:border-0 last:pb-0"
                >
                  <dt className="mono text-xs uppercase tracking-widest text-muted">{k}</dt>
                  <dd className="text-right text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section id="skills" className="shell scroll-mt-24 py-16 md:py-24">
        <SectionHeading index="03 / Toolkit" title="What I work with" />
        <div className="grid gap-10 md:grid-cols-2">
          {SKILLS.map((s, i) => (
            <Reveal key={s.group} delay={i * 60}>
              <div>
                <h3 className="font-display text-xl text-ink">{s.group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="mono rounded-md border border-line bg-paper-2/40 px-3 py-1.5 text-xs text-ink-soft"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="shell scroll-mt-24 py-16 md:py-24">
        <SectionHeading index="04 / Freelance" title="Available for select work" />
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="space-y-5 text-lg leading-relaxed text-ink-soft pretty">
              <p>
                Alongside my full-time role, I take on a small amount of freelance and
                contract work. If you need a senior pair of hands that can take
                something from a rough idea to shipped, I&rsquo;d be glad to talk.
              </p>
              <p>
                I work remotely and I&rsquo;m comfortable across US and EU time zones.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-xl border border-line bg-paper-2/50 p-6">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                <span className="mono text-xs uppercase tracking-widest text-accent">
                  Available for freelance
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Part-time and contract work, remote, flexible across time zones.
              </p>
              <a
                href={`mailto:${CONTACT.email}?subject=Freelance%20enquiry`}
                className="mt-5 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
              >
                Start a conversation
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 60} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-line bg-paper-2/40 p-6">
                <span className="mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft pretty">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="shell scroll-mt-24 py-20 md:py-28">
        <Reveal>
          <span className="kicker">05 / Contact</span>
          <h2 className="mt-5 max-w-2xl text-4xl leading-tight balance md:text-6xl">
            Have a role or a project in mind?
          </h2>
          <p className="mt-6 max-w-lg text-lg text-ink-soft pretty">
            I&rsquo;m open to remote opportunities and interesting problems. The
            fastest way to reach me is email.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${CONTACT.email}`}
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              {CONTACT.email}
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="link-underline text-ink">
              LinkedIn
            </a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer" className="link-underline text-ink">
              GitHub
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
