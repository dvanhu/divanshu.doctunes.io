"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  CheckCircle,
  Sparkles,
  ArrowRight,
  HelpCircle,
  ShieldCheck,
  Zap,
  ChevronDown,
  Globe2,
  ChevronRight,
} from "lucide-react";

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const [pageviews, setPageviews] = useState(250000);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const tiers = [
    {
      name: "Community Starter",
      tagline: "For open-source projects, personal documentation, and small indie apps.",
      monthlyPrice: 0,
      annualPrice: 0,
      features: [
        "100% pure static HTML export",
        "20 pre-built documentation pages",
        "Complete XML sitemap indexing",
        "Dual light and dark theme switcher",
        "Deploy to GitHub Pages, Cloudflare, S3",
      ],
      ctaText: "Start Building Free",
      ctaLink: "/docs/quickstart",
      popular: false,
    },
    {
      name: "Scale & Growth",
      tagline: "For fast-growing SaaS products, API businesses, and AI platforms.",
      monthlyPrice: 49,
      annualPrice: 39,
      features: [
        "All 20 static pages & templates",
        "Automated multilingual translation proxy",
        "Sub-20ms global edge cache optimization",
        "Custom domain SSL certificate bridging",
        "Dedicated email & Slack channel support",
        "Priority translation queue",
      ],
      ctaText: "Get Scale Starter",
      ctaLink: "/docs/quickstart",
      popular: true,
    },
    {
      name: "Enterprise Dedicated",
      tagline: "For large enterprise software, mission-critical documentation, and banks.",
      monthlyPrice: 199,
      annualPrice: 159,
      features: [
        "Unlimited static pages & domains",
        "Custom SLA (99.99% uptime guarantee)",
        "Dedicated edge proxy clustering",
        "SOC2 & GDPR enterprise compliance",
        "Dedicated solutions architect",
        "Custom UI / brand design engineering",
      ],
      ctaText: "Contact Enterprise",
      ctaLink: "/contact",
      popular: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Pricing</span>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <CreditCard className="w-3.5 h-3.5" />
          <span>Transparent Pricing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Simple, Predictable Plans
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Open-source static starter kit is 100% free. Scale with automated translation proxies when your traffic expands.
        </p>

        {/* Annual / Monthly Toggle */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-xs font-semibold ${!annual ? "text-slate-900 dark:text-white" : "text-slate-500"}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className="w-12 h-6 rounded-full bg-slate-200 dark:bg-slate-800 p-1 border border-slate-300 dark:border-slate-700 transition-colors relative cursor-pointer"
          >
            <div
              className={`w-4 h-4 rounded-full bg-indigo-600 transition-transform ${
                annual ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-xs font-semibold flex items-center gap-1.5 ${annual ? "text-slate-900 dark:text-white" : "text-slate-500"}`}>
            Annual Billing
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {tiers.map((tier) => {
          const price = annual ? tier.annualPrice : tier.monthlyPrice;
          return (
            <div
              key={tier.name}
              className={`relative rounded-3xl p-8 transition-all flex flex-col justify-between ${
                tier.popular
                  ? "bg-white dark:bg-slate-900 border-2 border-indigo-500 shadow-xl dark:shadow-indigo-500/10 lg:-translate-y-2"
                  : "bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{tier.name}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {tier.tagline}
                  </p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
                    ${price}
                  </span>
                  <span className="text-xs text-slate-500">/ month</span>
                </div>

                <ul className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6 text-xs text-slate-700 dark:text-slate-300">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <Link
                  href={tier.ctaLink}
                  className={`w-full py-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all ${
                    tier.popular
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/25"
                      : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white"
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
