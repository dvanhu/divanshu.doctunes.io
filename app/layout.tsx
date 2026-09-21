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
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://divanshu.doctunes.io"),
  title: {
    default: "DocTunes Starter Kit — 100% Static Documentation Platform",
    template: "%s | DocTunes Starter Kit",
  },
  description:
    "Next-generation 100% static documentation starter kit with 20 pre-rendered pages, XML sitemap indexing, dual Light & Dark themes, and rich developer tools.",
  applicationName: "DocTunes Starter Kit",
  authors: [{ name: "DocTunes Team", url: "https://divanshu.doctunes.io" }],
  creator: "DocTunes",
  publisher: "DocTunes",
  keywords: [
    "static documentation starter kit",
    "next.js static export",
    "developer platform",
    "static docs",
    "doctunes",
    "typescript documentation",
    "api documentation",
    "interactive playground",
    "sitemap xml",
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
    title: "DocTunes Starter Kit — 100% Static Documentation Platform",
    description:
      "Next-generation 100% static documentation starter kit with 20 pre-rendered pages, XML sitemap indexing, dual Light & Dark themes, and rich developer tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DocTunes Starter Kit — 100% Static Documentation Platform",
    description:
      "Next-generation 100% static documentation starter kit with 20 pre-rendered pages, XML sitemap indexing, dual Light & Dark themes, and rich developer tools.",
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
        "Modern high-performance 100% static documentation starter kit.",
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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark h-full`} suppressHydrationWarning>
      <head>
        <link href="https://divanshu.doctunes.io/" hrefLang="x-default" rel="alternate" />
        <link href="https://hi.divanshu.doctunes.io/" hrefLang="hi" rel="alternate" />
        <link href="https://fr.divanshu.doctunes.io/" hrefLang="fr" rel="alternate" />
        <link href="https://de.divanshu.doctunes.io/" hrefLang="de" rel="alternate" />
        <script
          src="https://script-cdn.multilipi.com/static/JS/page_translations.js"
          crossOrigin="anonymous"
          defer
          {...({
            "multilipi-key": "fb5ea624-d96b-4e98-a018-4784396bdf5d",
            mode: "auto",
            "data-pos-x": "50",
            "data-pos-y": "50",
          } as React.HTMLAttributes<HTMLScriptElement>)}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-indigo-500 selection:text-white transition-colors">
        <ThemeProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
