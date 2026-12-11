
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#e62429",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://divanshu.doctunes.io"),

  title: {
    default: "Marvel × DC Multiverse — Official Collaboration Platform",
    template: "%s | Marvel × DC Multiverse",
  },

  description:
    "Official Marvel Studios & DC Entertainment Multiverse static documentation platform. 20 pre-rendered static pages, superhero archives, and comic reading guides.",

  applicationName: "Marvel × DC Multiverse",
  authors: [
    {
      name: "Multiverse Initiative",
      url: "https://divanshu.doctunes.io",
    },
  ],
  creator: "Marvel × DC",
  publisher: "Marvel × DC",

  keywords: [
    "marvel dc collab",
    "batman reading guide",
    "avengers doomsday",
    "static documentation starter kit",
    "next.js static export",
    "developer platform",
    "sitemap xml",
  ],

  alternates: {
    canonical: "https://divanshu.doctunes.io/",
    languages: {
      "x-default": "https://divanshu.doctunes.io/",
      "en-GB": "https://divanshu.doctunes.io/en-gb/",
      pa: "https://divanshu.doctunes.io/pa/",
      hi: "https://divanshu.doctunes.io/hi/",
      fr: "https://divanshu.doctunes.io/fr/",
      ps: "https://divanshu.doctunes.io/ps/",
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["en_GB", "pa_IN", "hi_IN", "fr_FR", "ps_AF"],
    url: "https://divanshu.doctunes.io/",
    siteName: "Marvel × DC Multiverse",
    title: "Marvel × DC Multiverse — Official Collaboration Platform",
    description:
      "Official Marvel Studios & DC Entertainment Multiverse static documentation platform. 20 pre-rendered static pages, superhero archives, and comic reading guides.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Marvel × DC Multiverse — Official Collaboration Platform",
    description:
      "Official Marvel Studios & DC Entertainment Multiverse static documentation platform. 20 pre-rendered static pages, superhero archives, and comic reading guides.",
    creator: "@marvel_dc",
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

  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://divanshu.doctunes.io/#website",
      url: "https://divanshu.doctunes.io/",
      name: "Marvel × DC Multiverse Starter Kit",
      description:
        "Official Marvel & DC Multiverse 100% static documentation starter kit.",
      inLanguage: ["en", "en-GB", "pa", "hi", "fr", "ps"],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://divanshu.doctunes.io/#software",
      name: "Marvel × DC Multiverse Kit",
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
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} light h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

        {/* Hreflang Language Alternatives */}
        <link
          href="https://divanshu.doctunes.io/"
          hrefLang="x-default"
          rel="alternate"
        />

        <link
          href="https://divanshu.doctunes.io/en-gb/"
          hrefLang="en-gb"
          rel="alternate"
        />

        <link
          href="https://divanshu.doctunes.io/pa/"
          hrefLang="pa"
          rel="alternate"
        />

        <link
          href="https://divanshu.doctunes.io/hi/"
          hrefLang="hi"
          rel="alternate"
        />

        <link
          href="https://divanshu.doctunes.io/fr/"
          hrefLang="fr"
          rel="alternate"
        />

        <link
          href="https://divanshu.doctunes.io/ps/"
          hrefLang="ps"
          rel="alternate"
        />

        {/* Multilingual Live Translation Script */}
        <script
          src="https://script-cdn.multilingual-live.com/media-seo/seo-scripts/white_label/page_translation_whitelabel.js"
          crossOrigin="anonymous"
          defer
          {...({
            "translation-live-api-key":
              "44d9060d-7dad-4089-a251-99f48cd39696",
            mode: "auto",
            "data-pos-x": "50",
            "data-pos-y": "50",
          } as React.HTMLAttributes<HTMLScriptElement>)}
        />

        {/* Structured Data / JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>

      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-red-500 selection:text-white transition-colors">
        <ThemeProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
