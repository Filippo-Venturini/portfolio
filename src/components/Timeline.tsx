import type { TimelineEntry } from "@/data/content";
import { LogoDisc } from "./LogoDisc";
import { RichText } from "./RichText";

export function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="ml-[3px] mt-[18px] border-l border-hairline">
      {items.map((item) => (
        <Row
          key={`${item.org}-${item.title}`}
          link={item.link}
          className="group row-hover relative -mr-4 grid grid-cols-1 items-start gap-x-7 gap-y-3 py-[18px] pb-[22px] pl-6 pr-4 no-underline sm:grid-cols-[150px_minmax(0,1fr)] sm:pl-7"
        >
          <span className="absolute -left-1 top-[25px] h-[7px] w-[7px] bg-paper transition-all group-hover:scale-150 group-hover:bg-white" aria-hidden />

          <div className="font-mono text-[11px] uppercase leading-[1.5] tracking-[.04em] text-paper sm:pt-1">
            {item.dates}
          </div>

          <div>
            {/* logo disc to the left of the title/organisation block, centred on it */}
            <div className="flex items-center gap-4">
              <LogoDisc
                logo={item.logo}
                alt={`${item.org} logo`}
                fit={item.logoFit}
                zoom={item.logoZoom}
                invert={item.logoInvert}
              />
              <div className="min-w-0">
                <h3 className="grad-text inline-block font-sans text-[18px] font-semibold leading-[1.2]">
                  {item.title}
                </h3>
                <div className="mt-[5px] text-[15px] text-muted">{item.org}</div>
                {item.badge && (
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[.04em] text-white">{item.badge}</div>
                )}
              </div>
            </div>
            <div className="mt-3 flex max-w-[680px] flex-col gap-[7px] sm:pl-[76px]">
              {item.bullets.map((b, i) => (
                <p key={i} className="text-pretty text-[15px] leading-[1.6] text-dim">
                  <RichText text={b} />
                </p>
              ))}
            </div>
          </div>
        </Row>
      ))}
    </div>
  );
}

/** A timeline row: a link when the entry has one, otherwise a plain block. */
function Row({ link, className, children }: { link?: string; className: string; children: React.ReactNode }) {
  if (link)
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  return <div className={className}>{children}</div>;
}
