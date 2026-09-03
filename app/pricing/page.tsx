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
        "Up to 50,000 monthly sub-proxy requests",
        "Next.js 15 starter kit source code",
        "80+ supported language regex engine",
        "Community Discord support",
        "Standard Vercel / Netlify edge deploy",
      ],
      ctaText: "Start Building Free",
      ctaLink: "/docs#getting-started",
      popular: false,
    },
    {
      name: "Scale & Growth",
      tagline: "For fast-growing SaaS products, API businesses, and AI platforms.",
      monthlyPrice: 49,
      annualPrice: 39,
      features: [
        "Up to 1,000,000 monthly sub-proxy requests",
        "Sub-20ms global edge cache optimization",
        "Custom domain SSL certificate bridging",
        "Automated SEO translation metadata tags",
        "Dedicated email & Slack channel support",
        "Priority translation queue",
      ],
      ctaText: "Start 14-Day Free Trial",
      ctaLink: "/docs",
      popular: true,
    },
    {
      name: "Enterprise Dedicated",
      tagline: "For large enterprise software, mission-critical documentation, and banks.",
      monthlyPrice: 199,
      annualPrice: 159,
      features: [
        "Unlimited monthly sub-proxy requests",
        "Dedicated MultiLipi proxy cluster instance",
        "99.99% uptime SLA with financial guarantee",
        "Custom regex dialect routing rules",
        "SOC2 & GDPR compliance agreement",
        "Dedicated solutions engineer",
      ],
      ctaText: "Contact Enterprise",
      ctaLink: "mailto:enterprise@doctunes.io",
      popular: false,
    },
  ];

  const faqs = [
    {
      q: "How does the sub-proxy routing impact page load performance?",
      a: "The Next.js edge middleware evaluates regex in under 2ms. Sub-proxy rewrites are executed via high-speed Cloudflare & Vercel edge networks, adding less than 15ms TTFB overhead while preserving your core origin URL.",
    },
    {
      q: "Can I use custom regional dialects like 'es-419' or 'sr-latn'?",
      a: "Yes! The starter kit's middleware.ts includes pre-configured regular expressions for 80+ locale variations including Latin/Cyrillic scripts, Brazilian vs European Portuguese, and regional Spanish dialects.",
    },
    {
      q: "Do I need to maintain separate translation databases?",
      a: "No! The MultiLipi sub-proxy handles dynamic neural translation and caching at the gateway layer, eliminating the need to maintain duplicate markdown files or localized database rows.",
    },
    {
      q: "Can I host this on my own AWS or Kubernetes cluster?",
      a: "Absolutely. The documentation starter kit is a standard Next.js standalone application that runs smoothly on Node.js Docker containers, Kubernetes, AWS ECS, or Cloudflare Workers.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
          <CreditCard className="w-3.5 h-3.5 text-indigo-400" />
          <span>Simple, Transparent Plans</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Scale Global Docs with Confidence
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Start for free with our open-source starter kit. Upgrade to cloud proxy clusters when your
          traffic scales internationally.
        </p>

        {/* Toggle Billing Switch */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <span
            className={`text-xs font-semibold cursor-pointer ${
              !annual ? "text-white" : "text-slate-400"
            }`}
            onClick={() => setAnnual(false)}
          >
            Monthly Billing
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className="w-12 h-6 rounded-full bg-slate-800 p-1 flex items-center transition-colors border border-slate-700"
          >
            <div
              className={`w-4 h-4 rounded-full bg-indigo-500 transition-transform ${
                annual ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span
            className={`text-xs font-semibold cursor-pointer flex items-center gap-1.5 ${
              annual ? "text-white" : "text-slate-400"
            }`}
            onClick={() => setAnnual(true)}
          >
            <span>Annual Billing</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {tiers.map((tier) => {
          const price = annual ? tier.annualPrice : tier.monthlyPrice;
          return (
            <div
              key={tier.name}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all ${
                tier.popular
                  ? "bg-gradient-to-b from-indigo-950/70 via-slate-900 to-slate-950 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/20"
                  : "bg-slate-900/60 border border-slate-800 hover:border-slate-700"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider shadow-md">
                  Most Popular for SaaS
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 min-h-[32px]">{tier.tagline}</p>
                </div>

                <div className="flex items-baseline gap-1 font-mono">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    ${price}
                  </span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>

                <ul className="space-y-3 pt-2 text-xs text-slate-300">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href={tier.ctaLink}
                  className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    tier.popular
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30"
                      : "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Traffic Volume Estimator Slider */}
      <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6 max-w-4xl mx-auto shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-400" /> Interactive Traffic & Request Estimator
            </h3>
            <p className="text-xs text-slate-400">
              Slide to calculate recommended proxy capacity and multi-region CDN bandwidth.
            </p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-cyan-400 font-mono">
              {pageviews.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400 block">reqs / month</span>
          </div>
        </div>

        <input
          type="range"
          min="10000"
          max="2000000"
          step="10000"
          value={pageviews}
          onChange={(e) => setPageviews(Number(e.target.value))}
          className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-500 block">Estimated Bandwidth</span>
            <span className="font-bold text-slate-200 text-sm">
              {(pageviews * 0.00045).toFixed(1)} GB / mo
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-500 block">Recommended Tier</span>
            <span className="font-bold text-indigo-400 text-sm">
              {pageviews < 50000
                ? "Community Free"
                : pageviews <= 1000000
                ? "Scale & Growth"
                : "Enterprise Cluster"}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-500 block">Global Edge POPs</span>
            <span className="font-bold text-emerald-400 text-sm">300+ Cities</span>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-3xl mx-auto space-y-6 pt-4">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold text-white">Frequently Asked Questions</h3>
          <p className="text-xs text-slate-400">Everything you need to know about the platform.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 text-left flex items-center justify-between text-sm font-semibold text-white hover:text-indigo-300"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    openFaq === idx ? "rotate-180 text-indigo-400" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
