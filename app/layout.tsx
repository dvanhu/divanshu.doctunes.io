import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://divanshu.doctunes.io"),
  title: {
    default: "DocTunes Starter Kit — Modern High-Performance Documentation Platform",
    template: "%s | DocTunes Starter Kit",
  },
  description:
    "Next-generation documentation starter kit with automated multi-language proxy middleware, rich interactive playgrounds, API references, and dark-mode aesthetics.",
  applicationName: "DocTunes Starter Kit",
  authors: [{ name: "DocTunes Team", url: "https://divanshu.doctunes.io" }],
  creator: "DocTunes",
  publisher: "DocTunes",
  keywords: [
    "documentation starter kit",
    "next.js 15",
    "multi-language sub-proxy",
    "developer platform",
    "multilipi",
    "doctunes",
    "typescript documentation",
    "api documentation",
    "interactive playground",
    "multilingual documentation",
  ],
  alternates: {
    canonical: "https://divanshu.doctunes.io/",
    languages: {
      "x-default": "https://divanshu.doctunes.io/",
      fr: "https://fr.divanshu.doctunes.io/",
      hi: "https://hi.divanshu.doctunes.io/",
      de: "https://de.divanshu.doctunes.io/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR", "hi_IN", "de_DE"],
    url: "https://divanshu.doctunes.io/",
    siteName: "DocTunes Starter Kit",
    title: "DocTunes Starter Kit — Modern High-Performance Documentation Platform",
    description:
      "Next-generation documentation starter kit with automated multi-language proxy middleware, rich interactive playgrounds, API references, and dark-mode aesthetics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DocTunes Starter Kit — Modern High-Performance Documentation Platform",
    description:
      "Next-generation documentation starter kit with automated multi-language proxy middleware, rich interactive playgrounds, API references, and dark-mode aesthetics.",
    creator: "@doctunes",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://divanshu.doctunes.io/#website",
      url: "https://divanshu.doctunes.io/",
      name: "DocTunes Starter Kit",
      description:
        "Modern high-performance documentation starter kit with automated multi-language proxy middleware.",
      inLanguage: ["en", "fr", "hi", "de"],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://divanshu.doctunes.io/#software",
      name: "DocTunes Starter Kit",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "All",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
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
        <link href="https://de.divanshu.doctunes.io/" hrefLang="de" rel="alternate" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          src="https://script-cdn.multilingual-live.com/media-seo/seo-scripts/white_label/page_translation_whitelabel.js"
          crossOrigin="anonymous"
          defer
          {...({
            "translation-live-api-key": "d67003b6-cb62-4642-b19d-4a914a0fd080",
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
