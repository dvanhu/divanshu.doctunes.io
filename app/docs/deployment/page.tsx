"use client";

import React from "react";
import Link from "next/link";
import {
  Cloud,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Server,
  Zap,
  Globe,
  UploadCloud,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function DeploymentPage() {
  const targets = [
    {
      title: "Vercel Static",
      badge: "Instant",
      desc: "Connect your GitHub repository and Vercel automatically detects Next.js static export.",
      code: `# vercel.json (Already included)
{
  "cleanUrls": true,
  "trailingSlash": false
}`,
    },
    {
      title: "Cloudflare Pages",
      badge: "Global Edge",
      desc: "Deploy directly to Cloudflare's global edge network for fast worldwide asset delivery.",
      code: `# Build Command:
npm run build

# Build Output Directory:
out`,
    },
    {
      title: "AWS S3 & CloudFront",
      badge: "Enterprise",
      desc: "Sync the static out folder to an S3 bucket with CloudFront CDN distribution.",
      code: `aws s3 sync ./out s3://your-docs-bucket --delete
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"`,
    },
    {
      title: "GitHub Pages",
      badge: "Free OSS",
      desc: "Host documentation for open-source repositories directly on github.io.",
      code: `npx gh-pages -d out -t true`,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/docs" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Docs
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Deployment</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
          <Cloud className="w-3.5 h-3.5" />
          <span>Multi-Cloud Deployment</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Deploying Static Documentation Anywhere
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Because this site is 100% static, you can deploy the generated <code className="text-indigo-600 dark:text-indigo-400 font-mono">out/</code> directory to any web server, CDN, or static hosting provider.
        </p>
      </div>

      {/* Platform Deploy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {targets.map((target) => (
          <div
            key={target.title}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{target.title}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 font-semibold">
                  {target.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{target.desc}</p>
            </div>
            <CodeBlock language="bash" code={target.code} />
          </div>
        ))}
      </div>

      {/* Navigation Footer */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/docs/configuration"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white"
        >
          <span>← Back to Configuration</span>
        </Link>
        <Link
          href="/docs/security"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md transition-all"
        >
          <span>Next: Security Protocols</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
