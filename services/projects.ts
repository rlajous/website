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
  "Screenshots and demo use demo data and fictional brands. The demo has no backend, and it comes with a guide: tasks that tick off as you try them, and pins to leave comments.";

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
    slug: "leyendas-pombero",
    featured: true,
    updated: "2027-01-01",
    name: "El julepe de Seven y Frontera",
    company: "Personal Project",
    type: "hobby",
    github: "",
    website: "https://pombero.navarrolajous.com",
    period: "2026",
    description:
      "A pixel-art adventure game about Argentine folklore, played in the browser. I designed it and built it with AI help.",
    detailedDescription:
      "A short adventure game about four Argentine legends: the Pombero, the Luz Mala, the Lobizón and the Ucumar. Five dogs and two grandparents walk through each story with scares and jokes, and there is no combat and no way to lose. I worked on the design and direction. The code, most of the art and the voices were made with AI tools. The game is in Spanish.",
    features: [
      "Four chapters, each set in a different region of Argentina.",
      "Each dog has its own ability, like hiding, pushing or sniffing.",
      "Plays with a keyboard or with touch controls on a phone.",
      "Progress is saved in the browser, with no account.",
    ],
    technologies: ["TypeScript", "Canvas", "Vite", "Vitest", "Generative AI"],
    banner: "/pombero/banner.jpg",
    gallery: [
      {
        title: "In the game",
        layout: "desktop",
        images: [
          { src: "/assets/pombero/shot-1.jpg", alt: "Pixel-art farmhouse kitchen with a grandmother in a rocking chair and two dogs.", caption: "Chapter 1, the dark house" },
          { src: "/assets/pombero/shot-2.jpg", alt: "Night scene on the plains with a mail truck, two grandparents and a group of dogs.", caption: "Chapter 2, the Luz Mala" },
          { src: "/assets/pombero/shot-3.jpg", alt: "A small rural school at night with the dogs arriving to deliver a letter.", caption: "Chapter 4, the Ucumar" },
        ],
      },
    ],
  },
  {
    id: 7,
    slug: "cinema-ticketing-concept",
    updated: "2026-12-29",
    name: "Cinema Ticketing Concept",
    company: "Unofficial Concept",
    type: "hobby",
    github: "",
    website: "https://cine.navarrolajous.com",
    period: "2026",
    description:
      "An unofficial concept redesign of how you buy tickets at Showcase, an Argentine cinema chain. It does not sell or charge anything.",
    detailedDescription:
      "A clickable concept that rethinks buying a cinema ticket on a phone: which showings you can still make, which seats are best, and paying without an account. It is unofficial and has no relation to Showcase or IMAX. Showtimes and prices come from the cinema's public pages. Seats, payment and tickets are simulated, nothing is sold or charged, and what you type stays in your browser. I built it with AI help. The concept is in Spanish.",
    features: [
      "Opens with the showings you can still get to at your cinema.",
      "Suggests seats and shows an approximate view of the screen from each one.",
      "Simulated checkout with no account, including splitting the payment.",
      "Falls back to a dated local copy when the public listings cannot be read.",
    ],
    technologies: ["React", "TypeScript", "Vite", "Vercel Functions"],
    banner: "/cine-concept/banner.jpg",
    gallery: [
      {
        title: "The concept",
        layout: "desktop",
        images: [
          { src: "/assets/cine-concept/shot-1.jpg", alt: "Seat selection screen with a seat map and an order summary.", caption: "Choosing seats, with the best pair already suggested" },
          { src: "/assets/cine-concept/shot-2.jpg", alt: "Price table by day and format, with the current day highlighted.", caption: "Prices by day, with today highlighted" },
        ],
      },
    ],
    galleryNote: "Unofficial concept. Names, logos and posters belong to their owners.",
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
      "A small language and compiler for matrix math, built for ITBA's compilers course. A Lex lexer and a Yacc grammar parse a C-like syntax into nodes, which are type-checked and translated into C that gets compiled into an executable. A matrix is a type of its own, so programs can declare matrices and add, subtract and multiply them.",
    features: [
      "A C-like syntax with int and matrix types, matrix literals, printf, while loops, if/else and #define.",
      "Matrix addition, subtraction, multiplication and scalar multiplication as plain operators.",
      "A Lex lexer and a Yacc parser, with a compiler.sh script that turns a source file into an executable.",
      "A translation stage that writes the program out as C, and a type-checking module.",
    ],
    challenges: [
      "Writing a grammar for the matrix literals and operators that Yacc could parse cleanly.",
      "Translating each node of the tree into the right piece of C.",
      "Keeping memory handling correct in the generated code.",
    ],
    impact:
      "Went through every stage of a compiler in one project: lexing, parsing, type checking and code generation.",
    technologies: ["C", "Lex", "Yacc"],
    banner: "/tp/ymca-compiler/banner.jpg",
    gallery: [
      {
        title: "Compiling and running",
        layout: "desktop",
        images: [
          { src: "/assets/tp/ymca-compiler/shot-1.jpg", alt: "Terminal showing the contents of Examples/input5.ymca and the compiler.sh invocation.", caption: "A YMCA program that declares matrices and prints their sum, product and scalar product" },
          { src: "/assets/tp/ymca-compiler/shot-2.jpg", alt: "Terminal listing the matrices printed by the compiled program.", caption: "Output of the compiled program: sum, difference, product and scalar product" },
          { src: "/assets/tp/ymca-compiler/shot-3.jpg", alt: "Terminal showing the source of a while-loop example and its ten numbered output lines.", caption: "A while-loop example, compiled and run" },
        ],
      },
    ],
    galleryNote: "Captured by building the repo and running its example programs. The output is real, unedited text from the terminal.",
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
      "An x86-64 operating system in C and Assembly with a scheduler, threads, memory allocator, semaphores, pipes and a shell, built for ITBA's Operating Systems course.",
    detailedDescription:
      "An x86-64 operating system for ITBA's Operating Systems course, built on a bare-bones kernel template with the Pure64 bootloader. On top of that base my group wrote the kernel services: a scheduler with processes and threads, a buddy memory allocator, semaphores, mutexes, pipes and channels. A text-mode shell runs commands such as ps and a producer-consumer demo. The repo also holds the course's earlier assignments, a shared-memory program with worker processes and a socket client and server.",
    features: [
      "A scheduler with processes, threads and a ps command that lists them.",
      "A buddy memory allocator.",
      "Semaphores, mutexes, pipes and channels for synchronization and communication.",
      "A text-mode shell with built-in commands and a producer-consumer demo.",
      "Keyboard, real-time clock and interrupt handling.",
    ],
    challenges: [
      "Context switching between processes and threads in a kernel with no libraries underneath.",
      "Making the synchronization primitives correct without a debugger.",
      "Sharing one memory allocator between the kernel and the processes.",
    ],
    impact:
      "Built first-hand understanding of what an operating system does, from interrupts to scheduling and memory.",
    technologies: ["C", "Assembly", "Makefile"],
    banner: "/tp/complex-os/banner.jpg",
    gallery: [
      {
        title: "Booting in QEMU",
        layout: "desktop",
        images: [
          { src: "/assets/tp/complex-os/shot-2.jpg", alt: "Terminal output of echo and ps, then a threadTest process listed with four threads.", caption: "The shell running echo and ps, then a test process that shows up as one pid with four threads" },
          { src: "/assets/tp/complex-os/shot-3.jpg", alt: "Producer-consumer demo output with full-buffer messages and a status line.", caption: "The producer-consumer demo: two producers and a consumer sharing a five-slot buffer" },
        ],
      },
    ],
    galleryNote: "Built from the TP2 directory of the repo and booted in QEMU. The screens are real captures of the text-mode display, scaled up.",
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
      "A small x86-64 kernel in C and Assembly with a graphical shell, a graph command and exception handlers, built for an ITBA course.",
    detailedDescription:
      "An x86-64 kernel written for an ITBA course, built on the same bare-bones template as Complex-OS. It boots into a graphical shell in a 1024x768 video mode, with a font renderer, a keyboard driver, interrupt handling and exception handlers. The shell draws graphs of lines and parabolas, prints the time and shows a register dump when the code divides by zero or runs an invalid instruction.",
    features: [
      "A shell in a graphical video mode with its own font rendering.",
      "Commands: echo, getTime, graph (lines and parabolas), clear, help and exit.",
      "Handlers for the divide-by-zero and invalid-opcode exceptions that print the CPU registers.",
      "A keyboard driver and interrupt dispatcher.",
      "A Makefile build that produces a bootable image that runs in QEMU.",
    ],
    challenges: [
      "Drawing text and graphics with no library, one pixel at a time.",
      "Catching CPU exceptions and showing the state of the registers.",
      "Getting the Assembly and C parts to agree at the boot handoff.",
    ],
    impact:
      "A small kernel with a visible result, which made low-level work easy to test and show.",
    technologies: ["C", "Assembly"],
    banner: "/tp/simple-so/banner.jpg",
    gallery: [
      {
        title: "Booting in QEMU",
        layout: "desktop",
        images: [
          { src: "/assets/tp/simple-so/shot-1.jpg", alt: "Graphical shell listing its available commands.", caption: "The graphical shell and its command list" },
          { src: "/assets/tp/simple-so/shot-2.jpg", alt: "Shell output of echo, getTime and a divide-by-zero exception with a register dump.", caption: "A divide-by-zero caught by the kernel, which prints the registers" },
          { src: "/assets/tp/simple-so/shot-3.jpg", alt: "A parabola drawn on the black screen with green axes.", caption: "The graph command drawing a parabola" },
        ],
      },
    ],
    galleryNote: "Booted in QEMU. The screens are real captures of the graphical display, scaled down to fit. The clock shows the virtual machine's time minus three hours, as the code does.",
    logos: ["/assets/companies/itba.png"],
  },
  {
    id: 4,
    slug: "pop3-server",
    name: "POP3 Proxy",
    company: "ITBA",
    type: "early-work",
    github: "https://github.com/rlajous/POP-3",
    website: "",
    period: "2019",
    description:
      "A POP3 proxy in C with non-blocking I/O, a management protocol and a MIME filter, built for a university networking course.",
    detailedDescription:
      "A group project for ITBA's communication protocols course: a proxy that sits between mail clients and an origin POP3 server and relays their sessions. It uses non-blocking I/O to serve many clients at once, has its own management protocol (SPCP) with a client, and comes with a MIME filter that runs on the retrieved messages. The repo also holds the group report and the presentation.",
    features: [
      "Relays POP3 sessions between clients and an origin server over TCP, parsing requests and responses on the way.",
      "Serves several clients at the same time with non-blocking I/O.",
      "SPCP, a management protocol with its own server side and command-line client.",
      "A MIME filter (stripmime) that processes the messages passing through the proxy.",
    ],
    challenges: [
      "Parsing the line-based POP3 protocol in both directions without blocking on slow clients.",
      "Escaping and unescaping multi-line responses correctly while they stream through.",
      "Designing a small management protocol next to the proxy itself.",
    ],
    impact:
      "A hands-on look at application-layer protocols and socket programming in C.",
    technologies: ["C", "Makefile"],
    banner: "/tp/pop3-server/banner.jpg",
    gallery: [
      {
        title: "Running the proxy",
        layout: "desktop",
        images: [
          { src: "/assets/tp/pop3-server/shot-1.jpg", alt: "Terminal transcript of a full POP3 session through the proxy.", caption: "One POP3 session through the proxy: USER, PASS, STAT, LIST, RETR, QUIT" },
          { src: "/assets/tp/pop3-server/shot-2.jpg", alt: "Terminal with interleaved, colour-coded transcripts of two simultaneous POP3 sessions.", caption: "Two clients served at the same time (first lines of the log)" },
        ],
      },
    ],
    galleryNote: "The repo is a POP3 proxy with its own management protocol and a MIME filter. The captures use a small fake origin server and test users I created, and show the proxy relaying sessions. The filter and the management client were not exercised.",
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
      "A group assignment that runs a Node.js REST API in a multi-node Kubernetes cluster behind an nginx proxy.",
    detailedDescription:
      "A group assignment for ITBA's networks course. A Node.js REST API runs in a multi-node Kubernetes cluster, in two versions, with an nginx proxy in front of the cluster nodes. The repo has the manifests, the proxy configuration, a step-by-step guide and the slides from the presentation.",
    features: [
      "Kubernetes manifests for two versions of the API and a service that exposes it.",
      "An nginx proxy that sends requests to the cluster nodes.",
      "A guide to start the cluster and apply each manifest in order.",
      "Slides for the class presentation.",
    ],
    challenges: [
      "Exposing the service so that traffic from outside the cluster reaches it.",
      "Running two versions of the same API side by side and choosing which one answers.",
      "Making the proxy find the nodes.",
    ],
    impact:
      "A first hands-on look at running containers on a cluster with several nodes.",
    technologies: ["Kubernetes", "Docker", "Node.js", "nginx"],
    banner: "/tp/kubernetes/banner.jpg",
    gallery: [
      {
        title: "The cluster running",
        layout: "desktop",
        images: [
          { src: "/assets/tp/kubernetes/shot-1.jpg", alt: "Terminal showing three Ready nodes and two Running pods with their IPs and node names.", caption: "One control-plane node and two workers, with the v1 and v2 API pods on different workers" },
          { src: "/assets/tp/kubernetes/shot-2.jpg", alt: "Terminal showing the service listing and a curl response with HTTP 200 from nginx.", caption: "The service on its node port, and a request answered by the API through the nginx proxy" },
        ],
      },
    ],
    galleryNote: "Recreated today on a throwaway three-node kind cluster instead of minikube, with the repo's manifests. The nginx proxy ran as a container next to the cluster, and only the version endpoint answers because the original database is gone. Some kubectl columns are trimmed.",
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
    website: "https://azki.navarrolajous.com",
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
    banner: "/tp/master-thesis/banner.jpg",
    gallery: [
      {
        title: "From the thesis",
        layout: "desktop",
        images: [
          { src: "/assets/tp/master-thesis/shot-1.jpg", alt: "Landing page design of the event app, a grid of events with filters and FAQs.", caption: "The high-fidelity design of the landing page" },
          { src: "/assets/tp/master-thesis/shot-2.jpg", alt: "Design of the tickets page, with an event image beside a QR code for each ticket.", caption: "The tickets page, with a QR code for each event" },
          { src: "/assets/tp/master-thesis/shot-3.jpg", alt: "Architecture diagram: Next.js frontend and backend, Gnosis Chain, Firestore, smart contract and zero-knowledge libraries.", caption: "The architecture of the prototype" },
        ],
      },
    ],
    galleryNote: "Figures from the thesis. The designs are the high-fidelity mockups of the prototype. The live demo, AZKI, is a front-end recreation with sample data, with no wallet or backend, and it includes a guide with tasks.",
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
      "Four assignments for the Artificial Intelligence course (SIA) at ITBA, written in Java with a team of five. They cover search algorithms on a Sokoban puzzle, genetic algorithms with different selection and crossover methods, and neural networks, including the XOR problem.",
    features: [
      "Search algorithms on Sokoban, including IDA* with custom heuristics.",
      "A genetic algorithm with several crossover and selection methods, including uniform and annular crossover and ranking selection.",
      "Multilayer perceptrons, including the XOR problem and non-linear cases.",
    ],
    challenges: [
      "Designing heuristics that cut down the number of nodes the search expands.",
      "Comparing the variants of each algorithm side by side.",
      "Working through four assignments in a group of five.",
    ],
    impact:
      "Hands-on practice with the classic search and learning methods behind modern AI.",
    technologies: ["Java", "Maven"],
    banner: "/tp/sia-ai-assignments/banner.jpg",
    gallery: [
      {
        title: "Running the assignments",
        layout: "desktop",
        images: [
          { src: "/assets/tp/sia-ai-assignments/shot-1.jpg", alt: "Terminal showing the solved Sokoban board and the search statistics.", caption: "IDA* with a custom heuristic solving a Sokoban level in 78 moves, expanding 15,081 nodes in about 4 seconds" },
          { src: "/assets/tp/sia-ai-assignments/shot-2.jpg", alt: "Terminal showing per-epoch training errors and four expected versus calculated XOR outputs.", caption: "A multilayer perceptron learning XOR: the error drops from 3.84 to 0.0013" },
        ],
      },
    ],
    galleryNote: "Built and run from the original code. The genetic algorithm needs data files that did not survive, so it is not shown. Parts of the output are shortened and marked with [...].",
    logos: ["/assets/companies/itba.png"],
  },
];
