"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  Sparkles,
  ExternalLink,
  PlusCircle,
  CheckCircle2,
  X,
  Globe2,
  ArrowRight,
  Star,
} from "lucide-react";

interface ShowcaseItem {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  imageBg: string;
  languages: number;
  stars: number;
}

const PROJECTS: ShowcaseItem[] = [
  {
    id: "doctunes-cloud",
    name: "DocTunes Cloud Studio",
    category: "Developer Tools",
    description: "Multi-language API reference and real-time audio synthesis documentation portal.",
    url: "https://divanshu.doctunes.io",
    imageBg: "from-indigo-600 to-violet-900",
    languages: 84,
    stars: 520,
  },
  {
    id: "neural-mesh",
    name: "NeuralMesh AI Platform",
    category: "AI & Machine Learning",
    description: "Distributed agent framework docs localized for Japanese, German, and Chinese teams.",
    url: "https://example.com/neuralmesh",
    imageBg: "from-cyan-600 to-blue-900",
    languages: 62,
    stars: 840,
  },
  {
    id: "hyper-cache",
    name: "HyperCache Distributed DB",
    category: "Infrastructure",
    description: "Global memory-first caching engine manual and interactive query playground.",
    url: "https://example.com/hypercache",
    imageBg: "from-emerald-600 to-teal-950",
    languages: 45,
    stars: 310,
  },
  {
    id: "multilipi-hub",
    name: "MultiLipi Language Matrix",
    category: "SaaS",
    description: "Enterprise translation proxy knowledge base and developer integration SDKs.",
    url: "https://sub-proxy.multilipi.com",
    imageBg: "from-rose-600 to-purple-950",
    languages: 80,
    stars: 920,
  },
];

export default function ShowcasePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectUrl, setProjectUrl] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
      setProjectName("");
      setProjectUrl("");
      setProjectDesc("");
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-800">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>Community Gallery</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Built with DocTunes
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Explore world-class documentation platforms, AI developer hubs, and SaaS knowledge
            bases powered by our multi-language starter kit.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-lg shadow-indigo-600/30 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Submit Your Project</span>
        </button>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className="group rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 hover:border-indigo-500/40 transition-all hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col"
          >
            {/* Visual Cover Banner */}
            <div className={`h-40 bg-gradient-to-tr ${project.imageBg} p-6 flex flex-col justify-between relative overflow-hidden`}>
              <div className="flex items-center justify-between text-xs text-white/90 font-medium">
                <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                  {project.category}
                </span>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                  <Globe2 className="w-3.5 h-3.5 text-cyan-300" />
                  <span>{project.languages} Locales</span>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white drop-shadow-md">
                  {project.name}
                </h3>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
              <p className="text-xs text-slate-300 leading-relaxed">
                {project.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                <div className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{project.stars} stars</span>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-bold"
                >
                  <span>Visit Live Hub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submission Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" /> Submit Your Project
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Project Submitted!</h4>
                <p className="text-xs text-slate-300">
                  Thank you! Our core maintainers will review and feature your documentation hub.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Project / Company Name</label>
                  <input
                    type="text"
                    required
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g. Acme Cloud Docs"
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Live URL</label>
                  <input
                    type="url"
                    required
                    value={projectUrl}
                    onChange={(e) => setProjectUrl(e.target.value)}
                    placeholder="https://docs.acme.com"
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Description & Key Locales</label>
                  <textarea
                    required
                    rows={3}
                    value={projectDesc}
                    onChange={(e) => setProjectDesc(e.target.value)}
                    placeholder="Describe what your documentation covers and how MultiLipi helps..."
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white transition-all shadow-md shadow-indigo-600/30"
                >
                  Submit for Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
