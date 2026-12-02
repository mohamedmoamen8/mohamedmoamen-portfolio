import { profile } from '../data';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap py-12 sm:py-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Let&apos;s talk.</h2>
            <p className="mt-2 max-w-prose text-sm text-muted">
              Open to internships and entry-level backend roles. I reply faster than most of my APIs.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 font-mono text-[13px]">
            <a href={`mailto:${profile.email}`} className="border-b border-line pb-0.5 hover:border-accent hover:text-accent">
              Email
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-line pb-0.5 hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-line pb-0.5 hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
            <a href="#contact" className="border-b border-line pb-0.5 hover:border-accent hover:text-accent">
              Contact Form
            </a>
          </div>
        </div>

        <p className="mt-10 font-mono text-[11.5px] text-muted/80">
          Built with React, TypeScript &amp; Tailwind. Try the konami code. {profile.phone} · Cairo,
          Egypt.
        </p>
      </div>
    </footer>
  );
}