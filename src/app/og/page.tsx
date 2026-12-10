import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { SwarmCanvas } from "@/components/swarm/SwarmCanvas";
import { FORMS, type SwarmForm } from "@/components/swarm/shapes";

// Source page for the social preview image (public/og.png): the top of the home page
// (swarm + hero) framed at 1200x630. Not linked from the site.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function OgCard({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  const { form } = await searchParams;
  const initialForm = FORMS.includes(form as SwarmForm) ? (form as SwarmForm) : "ai";
  return (
    <main className="h-[630px] w-[1200px] overflow-hidden bg-ink text-paper">
      {/* hide the Next.js dev badge while capturing */}
      <style>{`nextjs-portal{display:none!important}`}</style>
      <SwarmCanvas initialForm={initialForm} />
      <Hero />
    </main>
  );
}
