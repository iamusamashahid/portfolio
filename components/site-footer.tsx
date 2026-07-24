import { CONTACT } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative z-[2] border-t border-line">
      <div className="shell flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl text-ink">Let&rsquo;s build something.</p>
          <p className="mt-1 text-sm text-muted">
            Open to remote roles · based in Lahore, Pakistan
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href={`mailto:${CONTACT.email}`} className="link-underline text-ink">
            Email
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="link-underline text-ink">
            LinkedIn
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className="link-underline text-ink">
            GitHub
          </a>
        </div>
      </div>
      <div className="shell flex items-center justify-between border-t border-line-soft py-5 text-xs text-muted">
        <span className="mono">© {new Date().getFullYear()} Muhammad Usama Shahid</span>
        <a href="#top" className="mono hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
