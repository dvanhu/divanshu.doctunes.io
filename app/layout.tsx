import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DocTunes Starter Kit — Modern High-Performance Documentation Platform",
  description:
    "Next-generation documentation starter kit with automated multi-language proxy middleware, rich interactive playgrounds, API references, and dark-mode aesthetics.",
  keywords: [
    "documentation starter kit",
    "next.js 15",
    "multi-language sub-proxy",
    "developer platform",
    "multilipi",
    "doctunes",
    "typescript documentation",
  ],
  alternates: {
    canonical: "https://divanshu.doctunes.io/",
    languages: {
      "x-default": "https://divanshu.doctunes.io/",
      hi: "https://hi.divanshu.doctunes.io/",
      fr: "https://fr.divanshu.doctunes.io/",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark h-full`}>
      <head>
        <link href="https://divanshu.doctunes.io/" hrefLang="x-default" rel="alternate" />
        <link href="https://hi.divanshu.doctunes.io/" hrefLang="hi" rel="alternate" />
        <link href="https://fr.divanshu.doctunes.io/" hrefLang="fr" rel="alternate" />
        <script
          src="https://script-cdn.multilingual-live.com/media-seo/seo-scripts/white_label/page_translation_whitelabel.js"
          crossOrigin="anonymous"
          defer
          {...({
            "translation-live-api-key": "ce997847-a77e-467d-8666-4c4fbab0f29c",
            mode: "auto",
            "data-pos-x": "50",
            "data-pos-y": "50",
          } as React.HTMLAttributes<HTMLScriptElement>)}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
