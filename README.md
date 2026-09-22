# 🦸‍♂️ Marvel × DC Multiverse — Documentation Starter Kit

An official Marvel Studios & DC Entertainment Multiverse documentation platform and starter kit built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**.

Featuring pre-rendered static routes, interactive superhero archives, reading guides, built-in search, dark/light theme switching, and multilingual translation proxy integration.

---

## ✨ Features

- ⚡ **Next.js 16 & React 19** with Turbopack for ultra-fast performance.
- 🎨 **Tailwind CSS v4** with custom dark/light theme support.
- 🌐 **Multilingual Ready**: Configured for multi-language subdirectories (`/hi/`, `/fr/`, `/de/`, `/nl/`) powered by edge translation integration and `hreflang` SEO tags.
- 📚 **Full Documentation Suite**:
  - Quickstart, Architecture, CLI, Configuration, Deployment & Security guides.
  - Interactive API Reference and Playground.
  - Blog, Changelog, FAQ, Starters, and Showcase.
- 🦸 **Interactive Hero Roster**: Searchable Marvel & DC character database with character quotes, comics, and multimedia showcase.
- 🔍 **Search & Command Palette**: Instant client-side modal search across all documentation sections.
- 🚀 **SEO & Schema Optimized**: Auto-generated dynamic `sitemap.xml`, `robots.txt`, OpenGraph metadata, and structured JSON-LD schemas.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18.18+ or 20+)
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/dvanhu/documentation-starter-kit.git
   cd documentation-starter-kit
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the local development server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server on `localhost:3000` |
| `npm run build` | Build the optimized production application |
| `npm run start` | Run the built production server locally |
| `npm run lint` | Run ESLint across all TypeScript and TSX files |

---

## 📁 Project Structure

```text
documentation-starter-kit/
├── app/
│   ├── about/             # About the Multiverse platform
│   ├── api-reference/     # Interactive API documentation
│   ├── blog/              # Multiverse blog & announcements
│   ├── changelog/         # Product updates & release history
│   ├── contact/           # Contact & support page
│   ├── docs/              # Core documentation
│   │   ├── architecture/  # Architecture & design breakdown
│   │   ├── cli/           # CLI tool documentation
│   │   ├── configuration/ # Configuration guide
│   │   ├── deployment/    # Vercel & cloud deployment guide
│   │   ├── quickstart/    # Getting started guide
│   │   └── security/      # Security & compliance
│   ├── faq/               # Frequently asked questions
│   ├── integrations/      # Third-party integrations
│   ├── playground/        # Interactive code & component playground
│   ├── pricing/           # Tier & pricing breakdown
│   ├── privacy/           # Privacy policy & terms
│   ├── showcase/          # Community & project showcase
│   ├── starters/          # Starter templates repository
│   ├── layout.tsx         # Root layout with SEO, theme provider & head tags
│   ├── page.tsx           # Multiverse landing & hero discovery hub
│   ├── robots.ts          # Dynamic robots.txt generation
│   └── sitemap.ts         # Dynamic sitemap.xml generator
├── components/            # Reusable UI components (Navbar, Footer, Search, etc.)
├── middleware.ts          # Edge middleware for Multilipi multilingual proxy routing
├── next.config.ts         # Next.js build configuration
└── package.json           # Dependencies and scripts
```

---

## 🌍 Multilingual Integration

The platform includes Edge Middleware ([`middleware.ts`](./middleware.ts)) configured to route language sub-paths (`/hi/`, `/fr/`, `/de/`, `/nl/`, etc.) seamlessly to the translation proxy while serving the base site on `/`.

---

## 🚢 Deployment

### Deploy on Vercel

The fastest way to deploy is using the [Vercel Platform](https://vercel.com/):

1. Push your repository to GitHub.
2. Import the project into Vercel.
3. Vercel will automatically detect Next.js and deploy your application.

---

## 📄 License

This project is private and maintained by the Multiverse Initiative team.
