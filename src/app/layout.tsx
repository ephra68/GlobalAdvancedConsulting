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
  title: "GLOBAL Advanced Consulting",
  description:
    "Cabinet de conseil, études et accompagnement stratégique au Tchad.",
  keywords: [
    "GLOBAL AC",
    "consulting",
    "conseil",
    "Tchad",
    "études",
    "formation",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--surface)] text-[var(--ink)]">{children}</body>
    </html>
  );
}
