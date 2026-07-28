import { CONTAINER } from "@/components/ui/Section";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className={`${CONTAINER} flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between`}>
        <p className="label text-muted">{site.name} © 2026</p>

        <p className="label text-dim">Built with code, models &amp; curiosity.</p>

        <p className="label flex items-center gap-2.5 text-cyan">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan text-cyan" />
          System Online
        </p>
      </div>
    </footer>
  );
}
