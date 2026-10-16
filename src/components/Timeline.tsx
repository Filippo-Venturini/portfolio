import Image from "next/image";
import type { TimelineEntry } from "@/data/content";
import { RichText } from "./RichText";

export function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="ml-[3px] mt-[18px] border-l border-hairline">
      {items.map((item) => (
        <a
          key={`${item.org}-${item.title}`}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative grid grid-cols-[minmax(0,1fr)_52px] items-start gap-x-5 gap-y-3 py-[18px] pb-[22px] pl-6 no-underline sm:grid-cols-[150px_minmax(0,1fr)_52px] sm:gap-7 sm:pl-7"
        >
          <span className="absolute -left-1 top-[25px] h-[7px] w-[7px] bg-paper" aria-hidden />

          <div className="order-1 font-mono text-[11px] uppercase leading-[1.5] tracking-[.04em] text-paper sm:pt-1">
            {item.dates}
            {item.badge && (
              <>
                <div className="mt-1 text-dim">{item.badge.label}</div>
                <div className="text-white">{item.badge.value}</div>
              </>
            )}
          </div>

          <div className="order-3 col-span-2 sm:order-2 sm:col-span-1">
            <h3 className="grad-text inline-block font-sans text-[18px] font-semibold leading-[1.2]">
              {item.title}
            </h3>
            <div className="mt-[5px] flex flex-wrap items-center gap-[10px]">
              <span className="text-[14px] text-muted">{item.org}</span>
            </div>
            <div className="mt-3 flex max-w-[640px] flex-col gap-[6px]">
              {item.bullets.map((b, i) => (
                <p key={i} className="text-pretty text-[14px] leading-[1.55] text-dim">
                  <RichText text={b} />
                </p>
              ))}
            </div>
          </div>

          <div className="order-2 flex h-[52px] w-[52px] items-center justify-center overflow-hidden bg-white sm:order-3">
            {item.logoFit === "cover" ? (
              <Image
                src={item.logo}
                alt={`${item.org} logo`}
                width={52}
                height={52}
                className="block h-[52px] w-[52px] object-cover"
                style={item.logoInvert ? { filter: "invert(1)" } : undefined}
              />
            ) : (
              <Image
                src={item.logo}
                alt={`${item.org} logo`}
                width={36}
                height={36}
                className="block h-9 w-9 object-contain"
                style={{
                  transform: item.logoZoom ? `scale(${item.logoZoom})` : undefined,
                  filter: item.logoInvert ? "invert(1)" : undefined,
                }}
              />
            )}
          </div>
        </a>
      ))}
    </div>
  );
}
