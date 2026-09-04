import { GithubMark, LinkedinMark, MediumMark } from "@/components/ui/Brand";
import { CONTAINER } from "@/components/ui/Section";
import { site } from "@/lib/site";

const SOCIALS = [
  { href: site.github, label: "GitHub", Icon: GithubMark },
  { href: site.linkedin, label: "LinkedIn", Icon: LinkedinMark },
  { href: site.medium, label: "Medium", Icon: MediumMark },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className={`${CONTAINER} flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between`}>
        <p className="label text-muted">
          {site.name} © 2026 · {site.school}
        </p>

        <nav aria-label="Social" className="flex flex-wrap items-center gap-5">
          {SOCIALS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="label flex items-center gap-2 text-dim transition-colors duration-300 hover:text-blue"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </a>
          ))}
        </nav>

        <p className="label flex items-center gap-2.5 text-blue">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-blue text-blue" />
          Paris
        </p>
      </div>
    </footer>
  );
}
