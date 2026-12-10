import type { Hackathon } from "@/data/content";
import { LogoDisc } from "./LogoDisc";
import { RichText } from "./RichText";

export function Hackathons({ items }: { items: Hackathon[] }) {
  return (
    <div className="mt-[18px] grid grid-cols-1 gap-5 md:grid-cols-3">
      {items.map((h) => (
        <Card key={h.title} link={h.link}>
          <div className="flex items-center gap-3">
            <LogoDisc logo={h.logo} alt={`${h.event} logo`} fit={h.logoFit} zoom={h.logoZoom} size={44} />
            <div className="font-mono text-[11px] uppercase leading-[1.5] tracking-[.04em] text-dim">{h.event}</div>
          </div>
          <h3 className="grad-text mt-4 inline-block font-sans text-[18px] font-semibold leading-[1.2]">{h.title}</h3>
          <dl className="mt-3 flex flex-col gap-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[.08em] text-dim">Challenge</dt>
              <dd className="mt-1 text-pretty text-[14px] leading-[1.6] text-dim">
                <RichText text={h.challenge} />
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[.08em] text-dim">Impact</dt>
              <dd className="mt-1 text-pretty text-[14px] leading-[1.6] text-dim">
                <RichText text={h.impact} />
              </dd>
            </div>
          </dl>
          {h.link && (
            <div className="mt-auto pt-4 text-right font-mono text-[11px] uppercase tracking-[.04em] text-paper">GitHub ↗</div>
          )}
        </Card>
      ))}
    </div>
  );
}

function Card({ link, children }: { link?: string; children: React.ReactNode }) {
  const className =
    "group flex flex-col border border-hairline bg-[rgba(232,230,223,0.025)] p-5 no-underline transition-colors hover:border-paper hover:bg-[rgba(232,230,223,0.05)]";
  if (link)
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  return <div className={className}>{children}</div>;
}
