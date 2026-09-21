"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  CheckCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  ChevronRight,
  Shield,
  Flame,
  Crown,
} from "lucide-react";

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);

  const tiers = [
    {
      name: "S.H.I.E.L.D. Cadet 🛡️",
      tagline: "For indie heroes, open-source projects, and personal documentation portals.",
      monthlyPrice: 0,
      annualPrice: 0,
      badge: "FREE FOREVER",
      badgeColor: "bg-blue-600 text-white",
      features: [
        "100% pure static HTML export",
        "20 pre-built superhero documentation pages",
        "Complete XML sitemap indexing",
        "Stark Tech & Batcave dual themes",
        "Deploy to GitHub Pages, Cloudflare, S3",
      ],
      ctaText: "Enlist for Free 🚀",
      ctaLink: "/docs/quickstart",
      popular: false,
    },
    {
      name: "Justice League Pro ⚡",
      tagline: "For high-traffic hero teams, SaaS startups, and mission-critical docs.",
      monthlyPrice: 49,
      annualPrice: 39,
      badge: "AVENGER APPROVED 🌟",
      badgeColor: "bg-red-600 text-white",
      features: [
        "All 20 static pages & suit templates",
        "Automated multilingual translation proxy",
        "Sub-20ms global edge cache optimization",
        "Custom domain SSL certificate bridging",
        "Dedicated Avengers Slack & Discord comms",
        "Priority translation queue",
      ],
      ctaText: "Claim Pro Armor 🛡️",
      ctaLink: "/docs/quickstart",
      popular: true,
    },
    {
      name: "Cosmic Multiverse Titan 👑",
      tagline: "For enterprise kingdoms, Wakanda, and universe-scale software architectures.",
      monthlyPrice: 199,
      annualPrice: 159,
      badge: "INFINITY TIER 💎",
      badgeColor: "bg-amber-500 text-slate-950",
      features: [
        "Unlimited static pages & multiversal domains",
        "99.99% uptime SLA guarantee",
        "Dedicated edge proxy clustering",
        "SOC2 & GDPR enterprise compliance",
        "Dedicated Stark Industries Solutions Architect",
      ],
      ctaText: "Contact Multiverse HQ 📡",
      ctaLink: "/contact",
      popular: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-6">
        <Link href="/" className="hover:text-amber-400 transition-colors">
          Multiverse Hub
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-white font-extrabold">Hero Membership Ranks 💎</span>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-300 font-extrabold text-xs">
          <Crown className="w-3.5 h-3.5" />
          <span>Transparent Hero Pricing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
          Hero Membership & Armor Plans 🛡️
        </h1>
        <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
          Open-source static documentation is 100% free forever. Upgrade to high-speed translation proxy tools when your traffic expands.
        </p>

        {/* Billing Switch */}
        <div className="pt-3 flex items-center justify-center gap-3">
          <span className={`text-xs font-bold ${!annual ? "text-white" : "text-slate-400"}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className="w-14 h-7 rounded-full bg-slate-800 p-1 border border-slate-700 transition-colors relative cursor-pointer"
          >
            <div
              className={`w-4 h-4 rounded-full bg-gradient-to-r from-red-600 to-amber-500 transition-transform ${
                annual ? "translate-x-7" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-xs font-bold flex items-center gap-1.5 ${annual ? "text-white" : "text-slate-400"}`}>
            Annual Billing
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold border border-emerald-500/30">
              Save 20% ⚡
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
              className={`collab-card p-8 flex flex-col justify-between ${
                tier.popular
                  ? "bg-slate-950/95 border-2 border-red-500 shadow-2xl shadow-red-600/20 lg:-translate-y-2"
                  : "bg-slate-950/80 border-slate-800"
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full ${tier.badgeColor}`}>
                    {tier.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white">{tier.name}</h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 leading-relaxed">
                    {tier.tagline}
                  </p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-black text-white">
                    ${price}
                  </span>
                  <span className="text-xs font-bold text-slate-400">/ month</span>
                </div>

                <ul className="space-y-2.5 border-t border-slate-800 pt-5 text-xs font-bold text-slate-300">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-black">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-800">
                <Link
                  href={tier.ctaLink}
                  className={`w-full py-3.5 flex items-center justify-center gap-2 rounded-xl text-xs font-extrabold transition-all ${
                    tier.popular
                      ? "bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white shadow-lg shadow-red-600/30"
                      : "bg-slate-800 hover:bg-slate-700 text-white"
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
    </div>
  );
}
