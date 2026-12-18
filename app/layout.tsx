import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { SanityLive } from "@/sanity/lib/live";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getStructuredData, siteMetadata } from "@/lib/metadata";
import { fetchProjectsLive } from "@/sanity/lib/projects";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: "#08090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { organization, website } = getStructuredData();
  const projects = await fetchProjectsLive();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-obsidian text-chrome selection:bg-crimson/30 selection:text-chrome">
        <Analytics />
        <JsonLd schemas={[organization, website]} />
        <MotionProvider>
          <Navbar projects={projects} />
          {children}
          <Footer />
          <SanityLive />
        </MotionProvider>
      </body>
    </html>
  );
}
