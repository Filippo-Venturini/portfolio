import { LINKS } from "@/data/content";

export function Footer() {
  return (
    <footer className="mt-12 flex items-center justify-between font-mono text-[11px] uppercase tracking-[.04em] text-dim">
      <span />
      <div className="flex gap-6">
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-paper no-underline hover:text-white">
          LinkedIn ↗
        </a>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="text-paper no-underline hover:text-white">
          GitHub ↗
        </a>
      </div>
    </footer>
  );
}
