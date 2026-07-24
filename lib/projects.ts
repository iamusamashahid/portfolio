export type Visual = "grid" | "stack" | "wave" | "chain" | "leaf";

export type Project = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  client: string;
  role: string;
  year: string;
  featured: boolean;
  visual: Visual;
  stack: string[];
  highlights: string[];
  sections: { heading: string; body: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "design-system",
    index: "01",
    title: "UI Refresh & Component Library",
    tagline:
      "Implementing a refreshed UI for a landscape-design SaaS and growing its shared component library.",
    client: "Landscape & outdoor-design SaaS · US",
    role: "Principal Engineer — UI/UX & front-end ownership",
    year: "May 2024 — Jul 2026",
    featured: true,
    visual: "grid",
    stack: ["Angular", "AG Grid Enterprise", "RxAngular", "TypeScript", "Tailwind CSS", "SCSS"],
    highlights: [
      "25+ new components added",
      "50+ components in total",
      "Data-heavy enterprise grids",
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "The product is a web app that outdoor-design professionals use to plan and quote projects. I owned its UI and UX, and I implemented a refreshed interface across the app.",
          "It already had a shared component library. My job was to modernise the interface and grow that library so new screens stay consistent as the product changes.",
        ],
      },
      {
        heading: "The problem",
        body: [
          "The existing UI needed refreshing, and the library had gaps. Several newer patterns weren't covered, so screens kept drifting back into one-off styling.",
          "The app is also genuinely data-heavy. There are large tables with server-side data, filtering, multi-selection, and bulk actions, and those had to stay fast while the refresh happened around them.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "I implemented the refreshed UI across the app, building on the existing library rather than replacing it. I added 25+ new components, which took the library to 50+ in total, and kept theming, dark mode, and shared styles consistent along the way.",
          "For the data grids I used AG Grid Enterprise with a server-side row model, and handled state reactively with RxAngular so the UI stayed responsive as data streamed in.",
          "I rolled the refresh out screen by screen against the live product instead of doing one big rewrite, so the app stayed usable the whole time.",
        ],
      },
      {
        heading: "Key decisions",
        body: [
          "Extend the existing library instead of forking it. New screens compose what's already there, and I only added components for patterns that genuinely didn't exist yet.",
          "Drive colour and contrast from tokens so theming and dark mode stay consistent as the library grows.",
          "Keep grid interactions on a server-side model so the app holds up with real datasets.",
        ],
      },
      {
        heading: "Where it landed",
        body: [
          "The app now runs on a refreshed, consistent UI, and the shared library has grown to 50+ components (25+ of them new) for the rest of the team to build on.",
        ],
      },
    ],
  },
  {
    slug: "member-portal",
    index: "02",
    title: "Community-Solar Member Portal",
    tagline:
      "A full-stack member portal I built on my own, from a custom ERP backend to a modern React front end.",
    client: "Community-solar cooperative · US",
    role: "Sole developer & owner",
    year: "2025",
    featured: true,
    visual: "stack",
    stack: ["Next.js 15", "React 19", "TypeScript", "React Query", "Odoo 18", "Python", "Stripe", "AWS Amplify"],
    highlights: [
      "Built entirely solo",
      "Stripe card + ACH payments",
      "Utility-data webhook pipeline",
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "A community-solar cooperative needed a portal where members could sign up, connect their utility accounts, manage billing and payments, pick a discount tier, and download invoices.",
          "I owned all of it: the architecture, the front end, the backend, the integrations, and the deployment, from the first commit to production.",
        ],
      },
      {
        heading: "The problem",
        body: [
          "The portal had to sit on top of a real ERP for accounting and member records, pull live billing data from external utility providers, and take payments, all behind a member experience that stays simple and approachable.",
          "Sensitive keys and sessions could never touch the browser, and the payment and onboarding flows had to be reliable enough to run unattended.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "The front end is Next.js 15 and React 19 (TypeScript, React Query, Tailwind, Storybook) on AWS Amplify. The backend is a custom Odoo 18 and Python module that exposes a REST API.",
          "Next.js API routes sit between the browser and the backend as a proxy, so provider keys and session cookies never leave the server.",
          "I integrated a utility-data provider through a webhook pipeline that keeps members' bills and meter readings in sync, and built Google sign-in, email and OTP two-factor auth, and a multi-step onboarding flow.",
        ],
      },
      {
        heading: "Key decisions",
        body: [
          "Route every backend call through server-side API routes instead of calling the ERP from the browser. That keeps secrets safe and puts session handling in one place.",
          "Handle Stripe properly: card and ACH tokenization with SetupIntents, saved-card payments, and an auto-pay cron for recurring invoices.",
          "Let provider webhooks drive bill and meter data, so the portal reflects real utility data without anyone syncing by hand.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "A production member portal covering signup, utility connection, billing, payments, and onboarding, built and shipped by one engineer, with full handoff documentation so anyone can pick it up later.",
        ],
      },
    ],
  },
  {
    slug: "tts-service",
    index: "03",
    title: "Multi-Provider Text-to-Speech Service",
    tagline:
      "One speech API for the whole org, sitting on top of five providers with full and streaming synthesis.",
    client: "Internal platform capability",
    role: "Design & implementation",
    year: "2026",
    featured: true,
    visual: "wave",
    stack: ["Node.js", "TypeScript", "OpenAI", "Google Cloud", "AWS Polly", "ElevenLabs", "Deepgram"],
    highlights: [
      "Provider-agnostic interface",
      "Full + streaming synthesis",
      "Five providers, one API",
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "A few teams wanted text-to-speech, and every provider has its own SDK, quirks, and trade-offs in voice quality, latency, and cost. Wiring providers in directly would have spread that mess across every project.",
          "So I built a shared service that gives teams speech through one consistent interface.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "The service wraps five providers (OpenAI, Google Cloud, AWS Polly, ElevenLabs, and Deepgram) behind a single API, so switching provider is a config change rather than a rewrite.",
          "It handles both full synthesis, where you generate the whole clip, and low-latency streaming, where playback starts while the audio is still being generated. That covers both batch and real-time use.",
        ],
      },
      {
        heading: "Key decisions",
        body: [
          "Normalise every provider down to one interface so callers never depend on a specific vendor's SDK.",
          "Treat streaming as a first-class mode, not an add-on, so latency-sensitive features feel responsive.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "A reusable capability any team can pick up without learning five different APIs, and swap providers freely as their quality, latency, or cost needs change.",
        ],
      },
    ],
  },
  {
    slug: "nft-platform",
    index: "04",
    title: "Web3 Integration for an NFT Platform",
    tagline: "Wallet connection, smart-contract calls, and the minting flow for an NFT launch.",
    client: "NFT platform",
    role: "Front-end & Web3 integration",
    year: "2022",
    featured: false,
    visual: "chain",
    stack: ["React", "TypeScript", "Web3", "MetaMask", "Ethereum"],
    highlights: ["MetaMask wallet connection", "Smart-contract calls", "Minting flow"],
    sections: [
      {
        heading: "Overview",
        body: [
          "I built the Web3 integration for an NFT platform: connecting MetaMask wallets, calling the project's smart contracts, and driving the minting flow from the front end.",
          "The work covered the full path from connecting a wallet to finishing a mint, including the states and errors that come with on-chain transactions.",
        ],
      },
    ],
  },
  {
    slug: "carbon-platform",
    index: "05",
    title: "Carbon-Footprint Tracking Platform",
    tagline: "Feature work across a modern TypeScript stack for a climate product.",
    client: "Climate & sustainability product",
    role: "Core engineer",
    year: "2022 — 2023",
    featured: false,
    visual: "leaf",
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
    highlights: ["Full-stack feature work", "Next.js + NestJS", "PostgreSQL"],
    sections: [
      {
        heading: "Overview",
        body: [
          "As a core engineer on a carbon-footprint product, I built features across a Next.js front end and a NestJS and PostgreSQL backend.",
          "It was squarely full-stack work: shipping the user-facing features along with the data models and APIs behind them.",
        ],
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
