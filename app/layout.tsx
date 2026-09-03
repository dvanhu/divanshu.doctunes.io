import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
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
      hi: "https://divanshu.doctunes.io/hi/",
      fr: "https://divanshu.doctunes.io/fr/",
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
        <link rel="alternate" href="https://divanshu.doctunes.io/" hrefLang="x-default" />
        <link rel="alternate" href="https://divanshu.doctunes.io/hi/" hrefLang="hi" />
        <link rel="alternate" href="https://divanshu.doctunes.io/fr/" hrefLang="fr" />
        <Script
          src="https://script-cdn.multilipi.com/static/JS/page_translations.js"
          strategy="beforeInteractive"
          {...{
            "multilipi-key": "48e47382-eca1-4436-ab57-b6663edfbddb",
            mode: "auto",
            "data-pos-x": "50",
            "data-pos-y": "50",
            crossOrigin: "anonymous",
          }}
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

