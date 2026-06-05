import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "PersonalityVerse - Free Personality Tests",
    template: "%s | PersonalityVerse"
  },
  description: "Take fun, instant personality, career, leadership, creativity, productivity, and relationship tests without login.",
  keywords: ["personality test", "career test", "leadership test", "free quiz", "PersonalityVerse"],
  openGraph: {
    title: "PersonalityVerse",
    description: "Instant personality tests with shareable results and optional AI reports.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
