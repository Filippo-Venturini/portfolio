import Image from "next/image";

export type LogoProps = {
  logo: string;
  alt: string;
  /** "cover" fills the disc edge to edge; "contain" (default) keeps the artwork inside with padding. */
  fit?: "contain" | "cover";
  /** Scale factor for a "contain" logo whose artwork has too much padding. */
  zoom?: number;
  invert?: boolean;
  size?: number;
};

/** Round logo tile with a hairline ring, echoing the profile photo and the swarm's rings. */
export function LogoDisc({ logo, alt, fit = "contain", zoom, invert, size = 60 }: LogoProps) {
  const inner = fit === "cover" ? size : Math.round(size * 0.62);
  return (
    <div
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-hairline bg-white transition-colors group-hover:border-paper"
      style={{ width: size, height: size }}
    >
      <Image
        src={logo}
        alt={alt}
        width={inner}
        height={inner}
        className={fit === "cover" ? "block object-cover" : "block object-contain"}
        style={{
          width: inner,
          height: inner,
          transform: zoom ? `scale(${zoom})` : undefined,
          filter: invert ? "invert(1)" : undefined,
        }}
      />
    </div>
  );
}
