export type TimelineEntry = {
  logo: string;
  title: string; // role or degree
  org: string; // company or school
  dates: string;
  link: string;
  bullets: string[]; // supports **bold** markers
  badge?: { label: string; value: string };
  /** How the logo sits in its 52px tile: "cover" fills the tile edge to edge (no white frame). */
  logoFit?: "contain" | "cover";
  /** Scale factor for a "contain" logo whose artwork has too much padding. */
  logoZoom?: number;
  /** Invert the logo colours (for dark-background artwork). */
  logoInvert?: boolean;
};

export type Project = {
  name: string;
  kind: string;
  tags: string;
  img: string;
  link: string;
};

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/filippo-venturini-4265b8235/",
  github: "https://github.com/Filippo-Venturini",
};

export const work: TimelineEntry[] = [
  {
    logo: "/hfarm_logo.png",
    org: "H-FARM",
    title: "AI & Signal Processing Engineer",
    dates: "Oct 2026 – Present",
    link: "https://www.h-farm.com/",
    bullets: [
      "Part of the team leading **AI development at H-EALTH**, H-FARM's new healthtech division.",
      "Working on **local LLM systems** running on-premise, **edge AI** and **robotic applications**.",
    ],
  },
  {
    logo: "/reply_logo.jpg",
    org: "Blue Reply IT",
    title: "AI Software Engineer",
    dates: "Oct 2024 – Oct 2026",
    link: "https://www.reply.com/blue-reply/it/",
    bullets: [
      "Designed a **multi-agent system** (LangGraph, Python) for automated end-to-end **JUnit test generation** from GitLab issues. Adopted by 2+ engineering teams within 3 months, saving **~60 QA hours/quarter** and fully replacing manual workflows.",
      "**Fine-tuned an LLM** (Qwen) via SFT+DPO for **Text-to-SQL** generation on a complex automotive schema (~50 tables), reaching **70% execution accuracy** vs. a 30% baseline — deployed in production for internal data querying.",
      "Built a **real-time clustering system** (Spring Boot, K8s, AWS, MongoDB) for road events powering autonomous driving features across **1M+ vehicles** — **85% latency reduction**, scaling to 30k+ daily events.",
    ],
  },
  {
    logo: "/ctx_vault.svg",
    logoZoom: 1.45,
    org: "CtxVault",
    title: "Open Source Author & Maintainer",
    dates: "Dec 2025 – Present",
    link: "https://github.com/Filippo-Venturini/ctxvault",
    bullets: [
      "Built a **local memory infrastructure for AI agents** — typed vaults (semantic + procedural), structural isolation, and persistent cross-session retrieval via **vector search** (FastAPI, ChromaDB, Python).",
      "Shipped to **PyPI** with **MCP server** support out of the box; **3.5k+ total downloads**, 35+ GitHub stars in the first week.",
    ],
  },
  {
    logo: "/spot_logo.jpg",
    org: "SPOT Software",
    title: "Software Engineer, Intern",
    dates: "Feb 2022 – Apr 2022",
    link: "https://www.spotdigitalmadesimple.com/it/",
    bullets: [
      "Developed modular web applications using **Angular microfrontends**, enabling independent deployment pipelines across feature teams.",
      "Implemented async data flows with **RxJS streams** and leveraged **functional programming patterns** (immutability, pure functions, monadic composition) to reduce side effects and improve code testability.",
    ],
  },
  {
    logo: "/vae_victis_logo.jpg",
    logoFit: "cover",
    logoInvert: true,
    org: "Vae Victis Games",
    title: "AI Tester, Intern",
    dates: "Jan 2018 – Mar 2018",
    link: "https://racecraft.tecnoplay.com/",
    bullets: [
      "Evaluated and optimized the **AI model for random circuit generation** in the sandbox racing game **RaceCraft**, enhancing track diversity and player experience. Tested and fine-tuned hyperparameters for AI-driven automated drivers, resulting in smoother, more competitive, and adaptive racing behavior.",
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    logo: "/unibo_logo.jpg",
    org: "University of Bologna",
    title: "MSc in Computer Science and Engineering",
    badge: { label: "Final mark", value: "110/110 cum laude" },
    dates: "2022 – 2024",
    link: "https://corsi.unibo.it/2cycle/ComputerScienceEngineering",
    bullets: [
      "Thesis focused on **decentralized multi-agent reinforcement learning via GNNs**, leading to a **published research paper**.",
    ],
  },
  {
    logo: "/universitat_politecnica_de_catalunya_logo.jpg",
    logoFit: "cover",
    org: "UPC Barcelona",
    title: "Erasmus – MSc in Artificial Intelligence",
    dates: "Sep 2023 – Feb 2024",
    link: "https://www.upc.edu/en",
    bullets: [
      "Coursework in **Computer Graphics, VR/AR and Cognitive Interaction with Robots**; built real-time simulations in C++, **AR/VR apps in Unity** and a MediaPipe pose-matching browser game.",
    ],
  },
  {
    logo: "/unibo_logo.jpg",
    org: "University of Bologna",
    title: "BSc in Computer Science and Engineering",
    badge: { label: "Final mark", value: "110/110 cum laude" },
    dates: "2019 – 2022",
    link: "https://corsi.unibo.it/1cycle/ComputerScienceEngineering",
    bullets: [
      "Thesis: built a **real-time network architecture in Unity (C#)** for collaborative **Mixed Reality on HoloLens 2**, supporting consistent multi-user state sync. Achieved **<50 ms latency** and 3,800 packets/sec throughput in high-entity-density scenarios over TCP and UDP.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "CtxVault",
    kind: "Local Semantic Memory",
    tags: "RAG, Multi-Agent, Semantic Search, MCP, Python, FastAPI, ChromaDB",
    img: "/ctx_vault.svg",
    link: "https://github.com/Filippo-Venturini/ctxvault.git",
  },
  {
    name: "TinyDiff",
    kind: "Diffusion Model",
    tags: "DDPM, UNet, Deep Learning, Pytorch, MNIST",
    img: "/tinydiff.png",
    link: "https://github.com/Filippo-Venturini/TinyDiff.git",
  },
  {
    name: "ARGUS",
    kind: "NASA Space Apps",
    tags: "3D Engine, Simulation, Astrophysics, ThreeJS",
    img: "/Argus.png",
    link: "https://github.com/Filippo-Venturini/meteor-madness/tree/main",
  },
  {
    name: "Swarm Coordination with GNNs",
    kind: "Paper",
    tags: "Graph Neural Networks, Multi-Agent, Reinforcement Learning",
    img: "/paper_2.png",
    link: "https://www.mdpi.com/2673-2688/6/11/282",
  },
  {
    name: "PlagueDotScala",
    kind: "Game",
    tags: "Scala, FP, SCRUM, TDD",
    img: "/PlagueDotScala.png",
    link: "https://github.com/Filippo-Venturini/PPS-22-plague",
  },
  {
    name: "ErasmusPlus",
    kind: "Website",
    tags: "MEVN Stack, GoogleMaps, HCI, UX",
    img: "/ErasmusPlus.png",
    link: "https://github.com/Filippo-Venturini/ErasmusPlus",
  },
  {
    name: "MovieNerd",
    kind: "Mobile Application",
    tags: "Android, Java, IMDB, Gamification",
    img: "/MovieNerd.png",
    link: "https://github.com/Filippo-Venturini/MovieNerd",
  },
];
