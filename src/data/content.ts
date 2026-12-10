export type TimelineEntry = {
  logo: string;
  title: string; // role or degree
  org: string; // company or school
  dates: string;
  link?: string;
  bullets: string[]; // supports **bold** markers
  badge?: string;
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
    link: "https://www.h-farm.com/en",
    bullets: [
      "Part of the team leading **AI development at H-EALTH**, H-FARM's new healthtech division.",
      "Working on **local LLM systems** running on-premise, **edge AI** and **robotic applications**.",
    ],
  },
  {
    logo: "/reply_logo.png",
    logoFit: "cover",
    org: "Reply",
    title: "AI Software Engineer",
    dates: "Oct 2024 – Oct 2026",
    link: "https://www.reply.com/en",
    bullets: [
      "Designed a **multi-agent system** (LangGraph, Python) for automated end-to-end **JUnit test generation** from GitLab issues. Adopted by 2+ engineering teams within 3 months, saving **~60 QA hours/quarter** and fully replacing manual workflows.",
      "**Fine-tuned an LLM** (Qwen) via SFT+DPO for **Text-to-SQL** generation on a complex automotive schema (~50 tables), reaching **70% execution accuracy** vs. a 30% baseline — deployed in production for internal data querying.",
      "Built a **real-time clustering system** (Spring Boot, K8s, AWS, MongoDB) for road events powering autonomous driving features across **1M+ vehicles** — **85% latency reduction**, scaling to 30k+ daily events.",
    ],
  },
  {
    logo: "/ctx_vault.svg",
    logoZoom: 2.1,
    org: "CtxVault",
    title: "Open Source Author & Maintainer",
    dates: "Dec 2025 – Present",
    link: "https://filippo-venturini.github.io/ctxvault/",
    bullets: [
      "Built an open source **memory infrastructure for AI agents**, modelling three kinds of memory: what an agent **knows**, how it **acts** and what **changed over time**. Fully local, no cloud.",
      "Engineered **semantic retrieval**, **time-aware facts** that can be rewound to any past date, and **per-agent access control** across multi-agent systems, exposed via **MCP**, HTTP API, Python and CLI.",
      "**20 releases**, **17k+ downloads**, **70+ GitHub stars** and **10 contributors**; listed on the **official MCP registry**.",
    ],
  },
  {
    logo: "/spot_logo.svg",
    logoZoom: 1.5,
    org: "SPOT Software",
    title: "Software Engineer, Intern",
    dates: "Feb 2022 – Apr 2022",
    link: "https://www.spot.it/en",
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
    logo: "/unibo_logo.png",
    logoZoom: 1.35,
    org: "University of Bologna",
    title: "MSc in Computer Science and Engineering",
    badge: "110/110 cum laude",
    dates: "2022 – 2024",
    link: "https://corsi.unibo.it/2cycle/ComputerScienceEngineering",
    bullets: [
      "Thesis on **decentralized multi-agent reinforcement learning with GNNs**: swarm policies trained on 10 agents keep coordinating teams **up to 3x larger with no retraining** (PyTorch Geometric). Published in the journal **AI (MDPI), 2025**.",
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
      "Coursework in **Computer Graphics, VR/AR and Cognitive Interaction with Robots**. Built real-time physics simulations in C++, **AR/VR apps in Unity** at 60 FPS, and a **MediaPipe pose-matching game** with **>90% accuracy** at <100 ms latency.",
    ],
  },
  {
    logo: "/unibo_logo.png",
    logoZoom: 1.35,
    org: "University of Bologna",
    title: "BSc in Computer Science and Engineering",
    badge: "110/110 cum laude",
    dates: "2019 – 2022",
    link: "https://corsi.unibo.it/1cycle/ComputerScienceEngineering",
    bullets: [
      "Thesis: built a **real-time network architecture in Unity (C#)** for collaborative **Mixed Reality on HoloLens 2**, supporting consistent multi-user state sync. Achieved **<50 ms latency** and 3,800 packets/sec throughput in high-entity-density scenarios over TCP and UDP.",
    ],
  },
];

export type Hackathon = {
  logo: string;
  logoFit?: "contain" | "cover";
  logoZoom?: number;
  event: string;
  title: string;
  challenge: string; // supports **bold** markers
  impact: string;
  link?: string;
};

export const hackathons: Hackathon[] = [
  {
    logo: "/nasa_logo.jpg",
    event: "NASA Space Apps Challenge 2025",
    title: "ARGUS: asteroid impact & deflection simulator",
    challenge:
      "Built a **3D physics engine** (Three.js, Node.js) for **asteroid orbital dynamics**, impact effects and **kinetic impactor deflection**, fed with real NEO data from NASA's NeoWs API.",
    impact:
      "Delivered a **real-time decision-support tool** for kinetic impactor trajectory optimization, turning physical simulation into visual outputs for non-technical stakeholders.",
  },
  {
    logo: "/datapizza_logo.jpg",
    event: "Datapizza Challenge",
    title: "Autonomous multi-agent restaurant ecosystem",
    challenge:
      "Engineered an **autonomous multi-agent restaurant** in a competitive multi-team simulation, with **closed-bid auctions**, **P2P trading** and dynamic menu generation over **100k+ recipes**.",
    impact:
      "Achieved **100x revenue growth** and **2.1x customer volume** through autonomous economic strategy and real-time serving optimization.",
  },
  {
    logo: "/elevenlabs_logo.jpg",
    logoFit: "cover",
    event: "ElevenLabs Hackathon by YellowTech",
    title: "Voice agent for airline customer support",
    challenge:
      "Built a **conversational voice agent** on the ElevenLabs platform, connected through **MCP tools** to an airline database.",
    impact:
      "Handled **flight information**, **bookings, cancellations and changes** end-to-end, with **escalation to human supervisors** when needed.",
  },
];

export const projects: Project[] = [
  {
    name: "CtxVault",
    kind: "Agent Memory Infrastructure",
    tags: "Agent Memory, Multi-Agent, MCP, RAG, Python, FastAPI, ChromaDB",
    img: "/ctx_vault.svg",
    link: "https://github.com/Filippo-Venturini/ctxvault",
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
