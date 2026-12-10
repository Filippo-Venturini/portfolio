import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const DESCRIPTION =
  "AI Engineer. I build multi-agent systems and AI pipelines, now working on edge AI and robotics. Open source author, published researcher and hackathon enjoyer.";

export const metadata: Metadata = {
  metadataBase: new URL("https://filippoventurini.netlify.app"),
  title: "Filippo Venturini",
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Filippo Venturini",
    title: "Filippo Venturini",
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Filippo Venturini, AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Filippo Venturini",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
