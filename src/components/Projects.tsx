import Image from "next/image";
import type { Project } from "@/data/content";

export function Projects({ items }: { items: Project[] }) {
  return (
    <div className="mt-[14px] grid grid-cols-1 gap-x-10 border-b border-hairline md:grid-cols-2">
      {items.map((p) => (
        <a
          key={p.name}
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group row-hover -mx-3 grid grid-cols-[84px_1fr] items-center gap-[14px] border-t border-hairline px-3 py-[14px] no-underline"
        >
          <Image
            src={p.img}
            alt={`${p.name} preview`}
            width={84}
            height={60}
            className="block h-[60px] w-[84px] border border-hairline bg-white object-cover transition-colors group-hover:border-paper"
          />
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[.04em] text-dim transition-colors group-hover:text-paper">{p.kind}</div>
            <h3 className="grad-text my-[3px] inline-block font-sans text-[17px] font-semibold leading-[1.15]">
              {p.name}
            </h3>
            <div className="text-[13px] leading-[1.5] text-dim">{p.tags}</div>
          </div>
        </a>
      ))}
    </div>
  );
}
