import Image from "next/image";
import { LINKS } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Hero() {
  return (
    <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-6 sm:grid-cols-[minmax(0,1fr)_180px] sm:px-10">
      <div className="pt-11 sm:pb-10">
        <h1 className="inline-block text-[36px] font-bold leading-none tracking-[-.03em] sm:text-[44px]">
          Hi, I&apos;m <span className="grad-text">Filippo</span>
        </h1>
        <p className="mt-[18px] max-w-[620px] text-pretty text-[17px] leading-[1.45] text-muted sm:text-[19px]">
          <b className="grad-text font-semibold">AI Engineer.</b> I build{" "}
          <b className="grad-text font-semibold">multi-agent systems</b> and AI pipelines, now
          working on <b className="grad-text font-semibold">edge AI and robotics</b>. Open source
          author, published researcher and hackathon enjoyer.
        </p>
      </div>

      <div className="flex flex-col items-center gap-[14px] pb-10 sm:py-10">
        <Image
          src="/profile_photo.jpg"
          alt="Filippo Venturini"
          width={180}
          height={180}
          priority
          className="block h-[180px] w-[180px] rounded-full border border-hairline object-cover"
          style={{ objectPosition: "42% 22%" }}
        />
        <div className="flex gap-[10px]">
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="block p-[6px] text-paper opacity-[.85] transition hover:text-white hover:!opacity-100"
          >
            <LinkedInIcon />
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="block p-[6px] text-paper opacity-[.85] transition hover:text-white hover:!opacity-100"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
