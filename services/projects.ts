/**
 * @module services/projects
 * @description Portfolio project data categorized by engagement type.
 * Consumed by the projects pages, LLM text generation, and Schema.org scripts.
 */
import { Project } from "@/domains/Project";
import { startups } from "@/services/experience";

const ploti = startups.find((startup) => startup.slug === "ploti");

/** Ploti's screenshot group with the given title, shared with the experience page. */
const plotiGallery = (title: string) => ploti?.screenshots?.filter((group) => group.title === title);

const PLOTI_NOTE =
  "Screenshots and demo use demo data and fictional brands. The demo has no backend.";

/**
 * Personal hobby and side projects displayed on the Side Projects tab of `/projects`.
 */
export const hobby: Project[] = [
  {
    id: 1,
    slug: "portfolio-v1",
    name: "Personal Website",
    company: "V1",
    type: "hobby",
    github: "https://github.com/rlajous/portfolio",
    website: "https://v1.navarrolajous.com",
    period: "2021",
    description: "The first iteration of my personal website.",
    technologies: [
      "Nuxt",
      "Vue.js",
      "S3",
      "Cloudfront",
      "Route 53",
      "SCSS",
      "CircleCI",
      "SMTP",
    ],
    banner: "/v1.navarrolajous.com.png",
  },
  {
    id: 2,
    slug: "funnis-game",
    name: "Funnis",
    company: "University Project",
    type: "hobby",
    github: "",
    website: "https://funnis.navarrolajous.com",
    period: "2021",
    description:
      "A game made in Unity for a university project about soccer tennis.",
    technologies: ["Unity", "S3", "Cloudfront", "Route 53"],
    banner: "/funnis.png",
  },
  {
    id: 3,
    slug: "windows-98-web3",
    name: "Windows 98 - Web 3 Edition",
    company: "Personal Project",
    type: "hobby",
    github: "https://github.com/rlajous/windows-98-web3",
    website: "https://windows98.navarrolajous.com",
    period: "2024",
    description: "A web version of Windows 98 with a Web 3 twist.",
    technologies: ["Next.js", "React", "Wagmi", "Vercel"],
    banner: "/windows98.gif",
  },
  {
    id: 4,
    slug: "cv",
    name: "LaTeX CV Template",
    company: "Personal Project",
    type: "hobby",
    github: "https://github.com/rlajous/cv",
    website: "",
    period: "2024",
    description:
      "My personal CV written in LaTeX. Published as a reusable template for others to fork.",
    technologies: ["LaTeX"],
    banner: "",
  },
  {
    id: 5,
    slug: "potrero",
    name: "Potrero",
    company: "Personal Project",
    type: "hobby",
    github: "",
    website: "https://playpotrero.com",
    period: "2026",
    description:
      "1v1 arcade soccer-tennis you play in the browser. Move, jump and kick the ball over the net on a neighborhood 'potrero' court — the modern, 3D reimagining of Funnis, now with online multiplayer.",
    detailedDescription:
      "Potrero is a browser-based 3D soccer-tennis game set in a barrio 'potrero' court. Rendered in real time with Three.js and React Three Fiber, it runs entirely in the browser with no install — playable on desktop with keyboard controls and on mobile with on-screen touch controls. Online 1v1 multiplayer is powered by Supabase. It's the spiritual successor to Funnis, an earlier Unity take on soccer-tennis.",
    features: [
      "Real-time 3D court rendered in the browser with Three.js and React Three Fiber.",
      "1v1 arcade soccer-tennis: move, jump and volley the ball over the net.",
      "Online multiplayer backed by Supabase.",
      "Cross-device play — keyboard on desktop, touch controls on mobile.",
      "Zero install: runs directly at playpotrero.com.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Vite",
      "Tailwind CSS",
      "Supabase",
    ],
    banner: "/playpotrero.com.png",
  },
  {
    id: 6,
    slug: "azki",
    name: "AZKI",
    company: "Personal Project",
    type: "hobby",
    github: "",
    website: "https://azki.navarrolajous.com",
    period: "2022",
    updated: "2026-12-09",
    description:
      "Anonymous event tickets: guests prove with a zero-knowledge proof that they are on the invite list, without revealing which wallet they are.",
    detailedDescription:
      "Organizers upload a CSV of invited addresses and each address becomes a Semaphore identity in the event's Merkle tree. A guest signs a message with their wallet, gets a ticket with a QR code that carries a zk proof of membership, and the door checks that proof against a contract on Gnosis Chain. Built the Next.js app and its API routes, and adapted Semaphore's example contract to manage the event groups. The linked demo runs on sample events and simulates the wallet, the proof and the on-chain check, with no backend.",
    features: [
      "Create an event from a cover image and a CSV snapshot of invited addresses.",
      "Sign a message with your wallet to get an anonymous ticket with a QR code.",
      "Verify a ticket's proof at the door without learning who the guest is.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "wagmi",
      "RainbowKit",
      "Semaphore",
      "Solidity",
      "Hardhat",
      "Gnosis Chain",
      "Firebase",
    ],
    banner: "/azki.jpg",
    logos: ["/assets/companies/azki.png"],
  },
  {
    id: 7,
    slug: "nft-arcade",
    name: "NFT Arcade",
    company: "Personal Project",
    type: "hobby",
    github: "",
    website: "https://nft-arcade.navarrolajous.com",
    period: "2022-2023",
    updated: "2026-12-09",
    description:
      "Browser games played with your own POAPs: spot yours among strangers' badges, or match pairs against the clock.",
    detailedDescription:
      "Players log in with a wallet and the games load their POAPs from the POAP API. The linked demo uses a snapshot of public POAP drops and a fictional collector instead, so it needs no wallet or API key.",
    features: [
      "POAP Memories: find your POAP among nine, with three lives.",
      "POAP Memotest: match pairs of your POAPs, with more pairs and more time each level.",
      "Log in with a wallet to play with your own collection.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Sass", "web3.js", "Web3Modal", "POAP API"],
    banner: "/nft-arcade.jpg",
    logos: ["/assets/companies/nft-arcade.png"],
  },
];

/**
 * Open-source contributions displayed on the Open Source tab of `/projects`.
 */
export const opensource: Project[] = [
  {
    id: 1,
    slug: "webacy-sdk",
    name: "@webacy-xyz/sdk",
    company: "Webacy",
    type: "opensource",
    github: "https://github.com/Webacy-Prod/sdk",
    website: "",
    npm: "https://www.npmjs.com/package/@webacy-xyz/sdk",
    docs: "https://docs.webacy.com/sdk/introduction",
    period: "2025-2026",
    description:
      "TypeScript SDK monorepo for the Webacy Risk Score API. Split into sdk-core, sdk-threat (address risk, sanctions, contracts, URL safety), and sdk-trading (holder analysis, sniper detection, bundler detection) for granular bundle size and clean per-domain APIs.",
    technologies: [
      "TypeScript",
      "pnpm",
      "Turborepo",
      "Vitest",
      "NPM",
      "OpenAPI 3.0",
    ],
    banner: "/webacy-sdk.png",
    logos: ["/assets/companies/webacy.png"],
  },
  {
    id: 2,
    slug: "poap-js",
    name: "@poap-xyz/poap-sdk",
    company: "POAP",
    type: "opensource",
    github: "https://github.com/poap-xyz/poap.js",
    website: "",
    npm: "https://www.npmjs.com/package/@poap-xyz/poap-sdk",
    docs: "https://sdk.poap.tech/",
    period: "2023-2024",
    description:
      "Public TypeScript SDK monorepo for the POAP ecosystem. Wraps POAP smart contracts, the GraphQL API, and drop / claim / mint flows behind a unified set of classes — cutting partner integration time by 50% and serving as the canonical entry point for third-party POAP developers.",
    technologies: [
      "TypeScript",
      "Rollup",
      "Yarn",
      "Jest",
      "GitHub Actions",
      "NPM",
      "GraphQL",
    ],
    banner: "/sdk.png",
    logos: ["/assets/companies/poap.png"],
  },
  {
    id: 3,
    slug: "claude-code-commands",
    name: "claude-code-commands",
    company: "Open Source",
    type: "opensource",
    github: "https://github.com/rlajous/claude-code-commands",
    website: "https://agents.navarrolajous.com",
    period: "2026",
    description:
      "Git Workflow — a host-neutral framework of slash commands, subagents, and hooks that lets AI agents ship software through a structured, inspectable delivery loop while keeping decisions human. Zero-config and framework-agnostic.",
    detailedDescription:
      "Git Workflow (v2.7.0) is a host-neutral framework for shipping software with AI agents while keeping decisions human — \"Ship software with agents. Keep decisions human.\" It gives agents one operating model that turns an issue into a release through a five-step delivery loop: start (issue → branch), commit (a verifiable history of diffs), finish (branch → pull request with context and validation), review (evidence weighed into an actionable decision), and release (validate, document what shipped, and sync branches). Every step leaves inspectable proof instead of hiding work inside an agent session, and review surfaces decision briefs — business rules, diagrams, and evidence a human can act on — rather than ceremony. The same 21 shared skills run across Claude Code and Codex, distributed via plugin marketplaces.",
    features: [
      "Five-step delivery loop — start → commit → finish → review → release — that turns issues into releases.",
      "Visible delivery loop: every step leaves inspectable proof (branches, commits, PRs, review decisions, releases) instead of hidden agent sessions.",
      "Evidence, not ceremony: decision briefs with business rules, diagrams, and proof, plus local notifications a human can act on.",
      "21 shared skills across four categories — shape the change, prove the change, deliver the change, and stay in the loop.",
      "Host-neutral: one operating model spanning Claude Code (terminal) and Codex, distributed via plugin marketplaces.",
      "Zero-config, framework-agnostic, and MIT licensed.",
    ],
    impact:
      "Released as v2.7.0 and published to plugin marketplaces, with ~30 GitHub stars and a public landing page at agents.navarrolajous.com.",
    technologies: ["Claude Code", "Codex", "Shell", "Markdown", "Git", "GitHub Actions"],
    banner: "/agents.navarrolajous.com.png",
  },
];

/**
 * Academic coursework and early interview/professional projects displayed on the Early Work tab of `/projects`.
 * These entries chronicle the student-to-professional arc: OS kernels and compilers at ITBA →
 * a token market built as a take-home interview → containerisation experiments → Master's thesis.
 */
export const earlyWork: Project[] = [
  {
    id: 101,
    slug: "ploti-driver-app",
    name: "Ploti Driver App",
    company: "Ploti",
    type: "early-work",
    github: "",
    website: "https://ploti-app.navarrolajous.com",
    period: "2018-2019",
    updated: "2026-12-08",
    description:
      "React Native app for drivers to sign up, share routes, and accept ad campaigns.",
    detailedDescription:
      "Led the team that built the driver app, the hardest part of Ploti to build.",
    features: [
      "Sign up with driver documents and vehicle details.",
      "Record and share driving routes.",
      "Browse campaigns, view details, and choose a wrap size.",
      "Track kilometers driven and earnings.",
    ],
    technologies: ["React Native", "Expo", "React Navigation", "Redux", "JavaScript"],
    banner: "/ploti/banner-app.jpg",
    logos: ["/assets/companies/ploti.png"],
    gallery: plotiGallery("Driver app"),
    galleryNote: PLOTI_NOTE,
  },
  {
    id: 102,
    slug: "ploti-brand-dashboard",
    name: "Ploti Brand Dashboard",
    company: "Ploti",
    type: "early-work",
    github: "",
    website: "https://ploti-empresas.navarrolajous.com",
    period: "2018-2019",
    updated: "2026-12-08",
    description:
      "React dashboard for brands to track their campaigns.",
    detailedDescription:
      "Wrote most of the dashboard, including campaign totals, vehicle lists, route maps, and heat maps on Mapbox GL.",
    features: [
      "View kilometers driven and estimated impressions by campaign.",
      "View the vehicles in each campaign.",
      "Explore campaign routes and heat maps.",
    ],
    technologies: ["React", "Redux", "Material UI", "Mapbox GL", "Chart.js", "D3", "i18next"],
    banner: "/ploti/banner-backoffice.jpg",
    logos: ["/assets/companies/ploti.png"],
    gallery: plotiGallery("Brand dashboard"),
    galleryNote: PLOTI_NOTE,
  },
  {
    id: 103,
    slug: "ploti-landing",
    name: "Ploti Landing Page",
    company: "Ploti",
    type: "early-work",
    github: "",
    website: "https://ploti.navarrolajous.com",
    period: "2018-2019",
    updated: "2026-12-08",
    description:
      "Public site with separate pages for drivers and brands.",
    detailedDescription:
      "Led the team that built Ploti's public site. Deployed on AWS with S3 and CloudFront.",
    features: [
      "Sign up as a driver.",
      "Request a campaign quote as a brand.",
    ],
    technologies: ["React", "React Router", "Axios", "AWS S3", "CloudFront"],
    banner: "/ploti/banner-landing.jpg",
    logos: ["/assets/companies/ploti.png"],
    gallery: plotiGallery("Landing page"),
    galleryNote: PLOTI_NOTE,
  },
  {
    id: 1,
    slug: "ymca-compiler",
    name: "YMCA Compiler",
    company: "ITBA",
    type: "early-work",
    github: "https://github.com/rlajous/YMCA",
    website: "",
    period: "2018",
    description:
      "Yet Another Matrix Compiler — a domain-specific language compiler for matrix operations built with Lex and Yacc.",
    detailedDescription:
      "A domain-specific language and compiler for matrix mathematics, built for ITBA's compiler-design course. Lexical analysis with Lex/Flex and grammar parsing with Yacc/Bison feed an abstract syntax tree that is translated into compilable C, letting users express matrix operations in a concise high-level syntax instead of hand-writing the equivalent C.",
    features: [
      "A custom grammar for declaring matrices and expressing matrix arithmetic (addition, multiplication, transposition, and scalar operations).",
      "A lexer built with Lex/Flex and a parser built with Yacc/Bison that produce an abstract syntax tree.",
      "A code-generation stage that emits compilable C from the source language.",
      "Compile-time semantic checks for matrix dimension compatibility.",
    ],
    challenges: [
      "Designing an unambiguous grammar that Yacc could parse cleanly without shift/reduce conflicts.",
      "Validating matrix dimension compatibility at compile time rather than letting it fail at runtime.",
      "Managing memory for intermediate matrix results in the generated C code.",
    ],
    impact:
      "Exercised the full compiler pipeline end to end — lexing, parsing, AST construction, semantic analysis, and code generation — in a single project.",
    technologies: ["C", "Lex", "Yacc"],
    banner: "",
    logos: ["/assets/companies/itba.png"],
  },
  {
    id: 2,
    slug: "complex-os",
    name: "Complex-OS",
    company: "ITBA",
    type: "early-work",
    github: "https://github.com/rlajous/Complex-OS",
    website: "",
    period: "2019",
    description:
      "University Operating Systems coursework: a small OS written in C and Assembly with custom kernel and bootloader.",
    detailedDescription:
      "An x86 operating system written from scratch in C and Assembly for ITBA's Operating Systems course. It covers the full path from power-on to a running kernel: a custom bootloader hands control to a kernel that sets up the low-level plumbing the rest of the system depends on.",
    features: [
      "A custom bootloader that prepares the CPU and loads the kernel into memory.",
      "A kernel entry point bridging the Assembly boot stage and the C runtime.",
      "Low-level interrupt and device handling to reach an interactive state.",
      "A Makefile-driven build that produces a bootable disk image.",
    ],
    challenges: [
      "Transitioning the CPU from 16-bit real mode into 32-bit protected mode during boot.",
      "Coordinating the handoff between Assembly and C across the boot boundary.",
      "Debugging at the hardware level with no operating system underneath to lean on.",
    ],
    impact:
      "Built first-hand intuition for the hardware/software boundary — from the bootloader up to a running kernel.",
    technologies: ["C", "Assembly", "Makefile"],
    banner: "",
    logos: ["/assets/companies/itba.png"],
  },
  {
    id: 3,
    slug: "simple-so",
    name: "Simple-SO",
    company: "ITBA",
    type: "early-work",
    github: "https://github.com/rlajous/Simple-SO",
    website: "",
    period: "2019",
    description:
      "Companion Operating Systems coursework project — a simpler kernel exploration written in C and Assembly. BSD-3 licensed.",
    detailedDescription:
      "A companion project to Complex-OS for ITBA's Operating Systems track. It pares an operating system down to its essential boot-to-kernel path in C and Assembly, kept deliberately small and readable as a learning reference. Released openly under the BSD-3-Clause license.",
    features: [
      "A minimal bootloader and kernel entry point written in Assembly and C.",
      "A focused, readable codebase intended as a reference for OS fundamentals.",
      "A Makefile build that produces a bootable image.",
    ],
    challenges: [
      "Reducing an operating system to its essential boot and kernel-entry steps without breaking correctness.",
      "Coordinating Assembly and C across the boot handoff in as little code as possible.",
    ],
    impact:
      "Distilled OS coursework into a minimal, reusable reference and shared it openly under BSD-3.",
    technologies: ["C", "Assembly"],
    banner: "",
    logos: ["/assets/companies/itba.png"],
  },
  {
    id: 4,
    slug: "pop3-server",
    name: "POP-3 Server",
    company: "ITBA",
    type: "early-work",
    github: "https://github.com/rlajous/POP-3",
    website: "",
    period: "2019",
    description:
      "A POP3 mail server implementation written in C for a university networking course.",
    detailedDescription:
      "A POP3 mail-retrieval server implemented in C for ITBA's networking course. It follows the POP3 protocol's command/response state machine over TCP sockets, serving mail clients exactly as the specification prescribes.",
    features: [
      "Implements core POP3 commands (USER, PASS, STAT, LIST, RETR, DELE, QUIT) across the AUTHORIZATION, TRANSACTION, and UPDATE states.",
      "Handles multiple simultaneous client connections over TCP sockets.",
      "Follows the POP3 RFC so standard mail clients can connect unmodified.",
    ],
    challenges: [
      "Implementing the POP3 state machine so commands are only accepted in valid states.",
      "Multiplexing many concurrent client connections without blocking.",
      "Parsing and answering the line-based protocol exactly as clients expect.",
    ],
    impact:
      "Deepened a practical understanding of application-layer protocols and socket programming in C.",
    technologies: ["C", "Makefile"],
    banner: "",
    logos: ["/assets/companies/itba.png"],
  },
  {
    id: 5,
    slug: "quipu-token-market",
    name: "Quipu — Token Market",
    company: "Interview Project",
    type: "early-work",
    github: "https://github.com/rlajous/QuipuFront",
    website: "https://quipu.navarrolajous.com",
    period: "2019-2020",
    description:
      "Token market built end-to-end as a take-home interview project — a Vue/JS frontend, a Node backend, and an Angular spike rebuilding the UI to evaluate the framework.",
    detailedDescription:
      "Built end-to-end for a job interview. Three repos make up the project: the frontend at https://github.com/rlajous/QuipuFront (deployed at quipu.navarrolajous.com), the Node backend at https://github.com/rlajous/Quipu-back, and an Angular rewrite spike at https://github.com/rlajous/Quipu-Angular-Rapid-Test (deployed at quipu-test.navarrolajous.com) used to compare frameworks.",
    technologies: ["JavaScript", "Vue", "Node.js", "Angular", "TypeScript"],
    banner: "/quipu.navarrolajous.com.png",
    logos: ["/assets/companies/quipu.png"],
  },
  {
    id: 6,
    slug: "kubernetes",
    name: "Kubernetes Lab",
    company: "ITBA",
    type: "early-work",
    github: "https://github.com/rlajous/kubernetes",
    website: "",
    period: "2021",
    description:
      "University project exploring container orchestration with Kubernetes and Docker.",
    detailedDescription:
      "A hands-on lab exploring container orchestration: containerizing a small application with Docker and deploying it to a Kubernetes cluster to study how scheduling, scaling, and service networking work in practice.",
    features: [
      "Dockerized application images paired with Kubernetes manifests (deployments and services).",
      "Experiments with horizontal scaling and replica/self-healing behavior.",
      "Service discovery and networking between pods inside the cluster.",
    ],
    challenges: [
      "Understanding the Kubernetes object model — pods, deployments, services — and how the pieces compose.",
      "Configuring container networking and exposing services correctly.",
    ],
    impact:
      "Built practical grounding in the container-orchestration concepts that underpin modern cloud deployments.",
    technologies: ["Kubernetes", "Docker", "JavaScript"],
    banner: "",
    logos: ["/assets/companies/itba.png"],
  },
  {
    id: 7,
    slug: "master-thesis",
    updated: "2026-12-10",
    name: "Master's Thesis",
    company: "ITBA × Technikum Wien",
    type: "early-work",
    github: "https://github.com/rlajous/MasterThesis",
    website: "",
    educationSlug: "msc-technikum-wien",
    period: "2022 — 2023",
    description:
      "Master's thesis on proving ownership of an NFT with zero-knowledge proofs, without revealing the owner's wallet, plus a working event-invitation prototype.",
    detailedDescription:
      "The thesis, written for the joint program between ITBA and Fachhochschule Technikum Wien, asks whether you can prove that you own an NFT without exposing your identity or the rest of your transaction history. It reviews the state of the art in zero-knowledge proofs, designs an architecture and builds a minimum viable product, a proof of invitation for events. The organizer registers a list of addresses, which can be taken from the holders of a POAP, and each guest proves with a zk-SNARK that they are on the list without saying which address is theirs. At the door, the guest shows a QR code and a smart contract verifies the proof. The thesis is typeset in LaTeX and has an abstract in German and English.",
    features: [
      "Proof of invitation: guests prove they are on an event's list without revealing their address.",
      "Guest lists can be built from the holders of a POAP.",
      "A smart contract manages the groups and verifies the zk-SNARK proofs, with about 90% test coverage.",
      "Usability tests over three iterations and a performance analysis of latency, throughput and resource use.",
    ],
    challenges: [
      "Choosing zero-knowledge libraries that were mature enough to build on at the time.",
      "Connecting zero-knowledge circuits to a Next.js front end and back end and a smart contract on Gnosis Chain.",
      "Proving ownership from a snapshot of the blockchain, which makes the proofs static, not dynamic.",
    ],
    impact:
      "In the thesis tests, proof generation took about 350 ms on average, the system handled 100 concurrent users, and satisfaction reached 85% in the third iteration.",
    technologies: [
      "Zero-Knowledge Proofs",
      "zk-SNARKs",
      "Solidity",
      "Hardhat",
      "Next.js",
      "TypeScript",
      "Ethereum",
      "Gnosis Chain",
      "LaTeX",
    ],
    banner: "",
    logos: [
      "/assets/companies/itba.png",
      "/assets/companies/technikum-wien.png",
    ],
  },
  {
    id: 8,
    slug: "sia-ai-assignments",
    updated: "2026-12-10",
    name: "SIA Assignments",
    company: "ITBA",
    type: "early-work",
    github: "",
    website: "",
    period: "2020",
    description:
      "Four group assignments in Java for ITBA's Artificial Intelligence course: search algorithms, genetic algorithms and neural networks.",
    detailedDescription:
      "Four assignments for the Artificial Intelligence course (SIA) at ITBA, written in Java with a team of five. They cover search, genetic algorithms with different selection and crossover methods, and neural networks, including the XOR problem.",
    features: [
      "Search algorithms for the first assignment.",
      "A genetic algorithm with several crossover and selection methods, including uniform and annular crossover and ranking selection.",
      "Neural networks, including the XOR problem and non-linear cases.",
    ],
    challenges: [
      "Comparing the variants of each algorithm side by side.",
      "Working through four assignments in a group of five.",
    ],
    impact:
      "Hands-on practice with the classic search and learning methods behind modern AI.",
    technologies: ["Java", "Gradle"],
    banner: "",
    logos: ["/assets/companies/itba.png"],
  },
];
