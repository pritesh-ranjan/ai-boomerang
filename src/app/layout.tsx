import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The AI Integration Index — Tracking the Automation Boomerang",
  description:
    "A data-driven timeline of premature AI automation, the resulting operational friction, and the quiet return to human-in-the-loop systems. Track companies that cut human roles for AI and faced consequences.",
  keywords: [
    "AI layoffs",
    "automation boomerang",
    "human in the loop",
    "AI integration",
    "rehiring",
    "CrowdStrike",
    "IBM",
    "Ford",
    "Klarna",
    "AI failures",
  ],
  openGraph: {
    title: "The AI Integration Index",
    description:
      "Tracking premature automation and the quiet return to human-in-the-loop systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-grid">{children}</body>
    </html>
  );
}
