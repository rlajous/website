/**
 * @module services/experience
 * @description Professional experience data used across experience pages, LLM text generation,
 * and Schema.org structured data scripts.
 */
import { Experience } from "@/domains/Experience";
import { TALK_DETAIL } from "@/constants/routes";

/**
 * Employment positions ordered by most recent first.
 * Rendered as {@link ExperienceCard} components on the Jobs tab of `/experience`.
 */
export const jobs: Experience[] = [
  {
    id: 1,
    slug: "webacy",
    position: "Product Engineer",
    company: "Webacy",
    companyLogo: "/assets/companies/webacy.png",
    period: "April 2025 — Present",
    type: "job",
    location: "Remote",
    companyUrl: "https://webacy.com",
    roles: [
      { position: "Product Engineer", period: "April 2026 — Present" },
      { position: "Staff Engineer", period: "April 2025 — April 2026" },
    ],
    responsibilities: [
      {
        text: "Launched pay-per-call API access for AI agents (x402, USDC on Base, no API key) from spike to mainnet in three weeks.",
        evidence: [{ label: "Docs", url: "https://docs.webacy.com/x402-payments" }],
      },
      {
        text: "Shipped Webacy's AI risk assistant (LLM function-calling over 13 risk tools) and a 7-tool MCP server with OAuth 2.1 sign-in and per-tool metering.",
        evidence: [{ label: "MCP docs", url: "https://docs.webacy.com/integrations/mcp-server" }],
      },
      "Built enterprise custom plans and self-serve billing: per-org contracts, metered overage, and monthly and annual plans.",
      {
        text: "Shipped the stablecoin, RWA and vault due-diligence product (A+ to F grades with per-criterion breakdowns) and depeg alerts that cut repeat alerts from ~30 a week per token to one per episode.",
        evidence: [{ label: "Grades", url: "https://docs.webacy.com/safety-grade" }, { label: "Depeg alerts", url: "https://docs.webacy.com/essentials/webhooks" }],
      },
      {
        text: "Built token-fraud detection that profiles launch developers across platforms (1,400+ profiled, 93 flagged for pump-and-dump), plus simulation-based honeypot and hidden-tax checks across EVM chains.",
        evidence: [{ label: "Talk", url: TALK_DETAIL("ethdenver-2026") }],
      },
      {
        text: "Expanded risk scoring to 13 chains (EVM, Solana, TON, Sui, Tron, Stellar, Bitcoin), now serving ~4M billable API calls a week to 50+ organizations, including leading wallets, DEX aggregators and a top LatAm marketplace.",
        evidence: [{ label: "Chains", url: "https://docs.webacy.com/supported-blockchains" }],
      },
      {
        text: "Made sanctions screening fail closed with daily in-house OFAC list ingestion across chains, so a provider outage can no longer return a wallet as clean.",
        evidence: [{ label: "Docs", url: "https://docs.webacy.com/compliance" }],
      },
      "Led the labeling-system redesign through an org-wide RFC (76 comments across teams) and shipped the label taxonomy that Webacy's risk explanations are built on.",
      {
        text: "Shipped @webacy-xyz/sdk and @webacy-xyz/cli and Mintlify docs with OpenAPI 3.0, cutting partner integration time from days to hours.",
        evidence: [{ label: "SDK docs", url: "https://docs.webacy.com/sdk/introduction" }, { label: "npm", url: "https://www.npmjs.com/package/@webacy-xyz/sdk" }, { label: "CLI", url: "https://www.npmjs.com/package/@webacy-xyz/cli" }],
      },
      "Moved label ingestion in-house, cutting third-party data queries ~98% (about 600 a day to 8).",
      "Replaced a third-party LP-holder provider with an in-house analyzer, shipped behind kill switches and parity evals.",
      {
        text: "Spoke at DuneCon and the DeFi Security Summit, generating 12 qualified leads, and closed an enterprise deal end to end.",
        evidence: [{ label: "DuneCon", url: TALK_DETAIL("dunecon-2025") }, { label: "DeFi Security Summit", url: TALK_DETAIL("defi-security-summit-2025") }],
      },
    ],
    technologies: [
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "AWS ECS Fargate",
      "SQS",
      "SNS",
      "Lambda",
      "Datadog",
      "AWS CDK",
      "Stripe",
      "PostHog",
      "x402",
      "MCP",
      "Mintlify",
      "OpenAPI 3.0",
      "Turborepo",
      "Multi-chain",
      "Web3",
    ],
  },
  {
    id: 2,
    slug: "poap",
    position: "Senior Software Engineer",
    company: "POAP",
    companyLogo: "/assets/companies/poap.png",
    period: "May 2021 — April 2025",
    type: "job",
    location: "Remote",
    companyUrl: "https://poap.xyz",
    responsibilities: [
      "Led a new product line end-to-end, from roadmap and stakeholder alignment to delivery, improving onboarding efficiency by 40%.",
      {
        text: "Co-built POAP.js, the public TypeScript SDK for POAP (third-largest contributor), cutting partner integration time by 50%.",
        evidence: [{ label: "GitHub", url: "https://github.com/poap-xyz/poap.js" }],
      },
      "Drove the Freeze Token smart-contract upgrade, improving token-migration security by 30%.",
    ],
    technologies: [
      "Solidity",
      "Node.js",
      "AWS",
      "Next.js",
      "TypeScript",
      "NPM",
      "Cloudflare",
      "Docker",
      "AWS CDK",
      "CI/CD",
      "HardHat",
      "Jest",
      "Blockchain",
      "Web3",
    ],
  },
  {
    id: 3,
    slug: "quipu-market",
    position: "Full Stack Developer",
    company: "Quipu Market",
    companyLogo: "/assets/companies/quipu.png",
    period: "April 2020 — May 2021",
    type: "job",
    location: "Buenos Aires, Argentina",
    companyUrl: "https://quipu.com.co/",
    responsibilities: [
      "Built the front-end design system, shared component library, and CI/CD pipeline, accelerating dev velocity 30% and cutting deployment errors 40%.",
    ],
    technologies: [
      "Angular",
      "NPM",
      "Firebase",
      "CSS",
      "JavaScript",
      "CI/CD",
      "Library Development",
      "Front-end Design Systems",
    ],
  },
  {
    id: 4,
    slug: "turismocity",
    position: "Full Stack Developer",
    company: "Turismocity",
    companyLogo: "/assets/companies/turismocity.png",
    period: "October 2019 — April 2020",
    type: "job",
    location: "Buenos Aires, Argentina",
    companyUrl: "https://www.turismocity.com.ar/",
    responsibilities: [
      "Integrated five external APIs, improving system response speed 20% and data consistency 25%.",
    ],
    technologies: [
      "APIs",
      "JavaScript",
      "Vue.js",
      "Stakeholder Management",
      "Front-end Design",
      "System Integration",
    ],
  },
  {
    id: 5,
    slug: "wolox",
    position: "Frontend Developer",
    company: "WOLOX",
    companyLogo: "/assets/companies/wolox.png",
    period: "June 2018 — October 2019",
    type: "job",
    location: "Buenos Aires, Argentina",
    responsibilities: [
      "Shipped client front ends at a software agency, moving between Angular, React and Vue.js projects.",
    ],
    technologies: ["Angular", "React", "Vue.js", "Bash", "AWS"],
  },
];

/**
 * Startup and entrepreneurial ventures ordered by most recent first.
 * Rendered on the Startups tab of `/experience`.
 */
export const startups: Experience[] = [
  {
    id: 1,
    slug: "dome",
    position: "Founding Member",
    company: "Dome",
    companyLogo: "/assets/companies/dome.png",
    period: "April 2022 — December 2022",
    type: "startup",
    location: "Remote",
    responsibilities: [
      "Built the product from scratch as a founding engineer, front end and back end, with CI/CD pipelines for both.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Nest.js",
      "Management",
      "AWS",
      "Vercel",
      "Leadership",
      "Blockchain",
    ],
  },
  {
    id: 2,
    slug: "ploti",
    position: "Co-founder",
    company: "PLOTI",
    companyLogo: "/assets/companies/ploti.png",
    period: "July 2018 — November 2019",
    type: "startup",
    location: "Buenos Aires, Argentina",
    responsibilities: [
      "Co-founded Ploti and led product and engineering for a GPS-based web and mobile product on AWS, with three developers.",
      "Made the web and mobile decisions, and worked on both the code and the design.",
      "Talked with GPS tracker providers to work out how to install and use their devices.",
    ],
    technologies: [
      "AWS",
      "React.js",
      "React Native",
      "PostgreSQL",
      "Express.js",
      "Management",
      "Cloud Services",
      "Leadership",
      "GPS Technologies",
    ],
    summary:
      "I co-founded Ploti (2018-2019), which paid drivers to wrap their cars with ads and gave brands impression reports. Story, screenshots and demos.",
    ogImage: "/assets/ploti/og.jpg",
    updated: "2026-12-08",
    demos: [
      { label: "Landing page", url: "https://ploti.navarrolajous.com" },
      { label: "Company backoffice", url: "https://ploti-empresas.navarrolajous.com" },
      { label: "Driver app", url: "https://ploti-app.navarrolajous.com" },
    ],
    highlights: [
      { value: "Founder", label: "I led product and engineering" },
      { value: "17 months", label: "From July 2018" },
      { value: "6 people", label: "Plus the wrapping crew" },
      { value: "Paid", label: "Real campaigns with paying clients" },
    ],
    story: [
      {
        title: "In short",
        paragraphs: [
          "I co-founded Ploti to take an idea to market: paying drivers to wrap their cars with ads, and giving brands numbers on what those cars reached. I led product and engineering, and we went from prototype to real campaigns with paying clients, with trackers installed in real cars.",
        ],
      },
      {
        title: "The idea",
        paragraphs: [
          "One of my co-founders brought the idea, based on a model already working in the US with companies like Wrapify and Carvertise. They asked me to help take it to market, and it looked like a great challenge to me.",
          "Drivers, mainly from ride-hailing apps, could earn extra money while doing what they already did. Brands got visibility, plus reports on the impressions their wrapped cars generated. The name comes from \"plotear\", the Argentine word for wrapping a car.",
        ],
      },
      {
        title: "How it worked",
        paragraphs: ["Two sides: drivers who lent their car, and companies that followed their campaign."],
        flows: [
          {
            label: "Driver",
            steps: [
              "Sign up and share your usual routes",
              "Get a campaign offer and accept it",
              "We wrap the car and install a tracker",
              "Drive as usual and start earning",
            ],
          },
          {
            label: "Company",
            steps: [
              "Sign up and get a dashboard",
              "Manage the drivers in the campaign",
              "Follow routes and impressions",
              "See projections",
            ],
          },
        ],
      },
      {
        title: "Measuring impressions",
        paragraphs: ["We paid for the wraps and had a trained crew doing them. At MVP stage we had no system against mileage cheating: we trusted our drivers."],
        flows: [
          {
            label: "From the street to the report",
            steps: [
              "A tracker picks up Bluetooth and Wi-Fi signals around the car",
              "Compared with Google Maps data",
              "Compared with Buenos Aires city government data",
              "Estimated impressions in the brand's dashboard",
            ],
          },
        ],
      },
      {
        title: "What we built",
        paragraphs: [
          "A landing page for drivers and companies, a mobile app for drivers in React Native, a company backoffice in React with maps and charts, and a REST API with Express and PostgreSQL behind a backend-for-frontend. The mobile app was the hardest part to build, although selling was harder than building.",
        ],
      },
      {
        title: "The team and my part",
        paragraphs: [
          "A CEO, someone running operations, three developers, me, and the wrapping crew. We met through a friend from university. I did it alongside my degree and another job, although it felt close to full time.",
          "I got into everything I could: product, code, design, and working out how to install and use the trackers. The one thing I stayed out of was wrapping cars. What I am proudest of is carrying the idea forward, closing clients and leading a team. What I remember most are the intense weekends we spent together building it.",
        ],
      },
      {
        title: "How it ended",
        paragraphs: [
          "The pandemic put an end to Ploti. Along the way we took part in several competitions.",
          "It left me with a critical eye for what works and what does not. I know a lot more today and things have changed very fast, but I still think the idea would work.",
        ],
      },
    ],
    screenshots: [
      {
        title: "Driver app",
        layout: "phone",
        images: [
          { src: "/assets/ploti/app-register.jpg", alt: "Ploti Account registration form", caption: "Sign up" },
          { src: "/assets/ploti/app-documents.jpg", alt: "Ploti Driver document upload step", caption: "Documents" },
          { src: "/assets/ploti/app-vehicle.jpg", alt: "Ploti Vehicle details step", caption: "Your car" },
          { src: "/assets/ploti/app-home.jpg", alt: "Ploti Home asking the driver to record a route", caption: "Record your route" },
          { src: "/assets/ploti/app-recording.jpg", alt: "Ploti Screen asking the driver to drive 50 kilometres", caption: "Drive to unlock campaigns" },
          { src: "/assets/ploti/app-ready.jpg", alt: "Ploti Route confirmed and campaigns ready", caption: "Route ready" },
          { src: "/assets/ploti/app-campaigns.jpg", alt: "Ploti List of available campaigns", caption: "Available campaigns" },
          { src: "/assets/ploti/app-detail.jpg", alt: "Ploti Campaign detail with wrap type, duration and payment", caption: "Campaign detail" },
          { src: "/assets/ploti/app-wrap.jpg", alt: "Ploti Choice between wrap sizes", caption: "Choose the wrap" },
          { src: "/assets/ploti/app-assigned.jpg", alt: "Ploti Home after applying to a campaign", caption: "Applied" },
          { src: "/assets/ploti/app-earnings.jpg", alt: "Ploti Kilometres driven and money earned", caption: "Earnings" },
          { src: "/assets/ploti/app-menu.jpg", alt: "Ploti App side menu", caption: "Menu" },
        ],
      },
      {
        title: "Company backoffice",
        layout: "desktop",
        images: [
          { src: "/assets/ploti/company-stats.jpg", alt: "Ploti Campaign statistics with kilometres and impressions charts", caption: "Campaign statistics" },
          { src: "/assets/ploti/company-cars.jpg", alt: "Ploti Table of vehicles in a campaign", caption: "Vehicles in the campaign" },
          { src: "/assets/ploti/company-heatmap.jpg", alt: "Ploti Heat map of where the campaign cars drove", caption: "Heat map" },
          { src: "/assets/ploti/company-routes.jpg", alt: "Ploti Map of the routes driven", caption: "Routes" },
          { src: "/assets/ploti/company-areas.jpg", alt: "Ploti Panel to draw a campaign area and set its price", caption: "Campaign areas and pricing" },
        ],
      },
      {
        title: "Landing page",
        layout: "desktop",
        images: [
          { src: "/assets/ploti/landing.jpg", alt: "Ploti Landing page for drivers: earn money while you drive", caption: "For drivers" },
          { src: "/assets/ploti/landing-companies.jpg", alt: "Ploti Landing page for companies: take your brand to the street", caption: "For companies" },
        ],
      },
    ],
    screenshotsNote: "Screenshots from the original code, run again in 2026 with demo data and fictional brands. Maps appear without their base layer.",
  },
];

/**
 * Freelance client engagements ordered by most recent first.
 * Rendered on the Freelance tab of `/experience`.
 */
export const freelance: Experience[] = [
  {
    id: 1,
    slug: "lukto-landing",
    position: "Lukto Landing Page",
    company: "Gamkat",
    period: "2021",
    type: "freelance",
    location: "Remote",
    companyUrl: "https://lukto.navarrolajous.com",
    companyLogo: "/assets/companies/gamkat.png",
    responsibilities: [
      "Designed and shipped an animated landing page for Gamkat's Lukto game, end-to-end.",
      "Set up AWS hosting (S3 + CloudFront + Route 53) and a CI/CD pipeline via GitHub Actions for one-click deploys.",
    ],
    technologies: [
      "Vue.js",
      "S3",
      "CloudFront",
      "Route 53",
      "SCSS",
      "GitHub Actions",
    ],
    banner: "/assets/Lukto.png",
  },
  {
    id: 2,
    slug: "bepanthene-landing",
    position: "Bepanthene Landing Page",
    company: "Bepanthene",
    period: "2020",
    type: "freelance",
    location: "Remote",
    companyUrl: "https://bepanthene.navarrolajous.com",
    companyLogo: "/assets/companies/bepanthene.png",
    responsibilities: [
      "Added the /desafio page to the existing Bepanthene marketing site, including a full standardization pass and responsive layout.",
      "Brought a previously source-less page under version control and shipped it through a reproducible AWS deploy.",
    ],
    technologies: [
      "Vue.js",
      "S3",
      "CloudFront",
      "Route 53",
      "SCSS",
      "GitHub Actions",
    ],
    banner: "/assets/bepanthene.png",
  },
  {
    id: 3,
    slug: "seeds-landing",
    position: "Seeds Landing Page",
    company: "Seeds",
    period: "2020",
    type: "freelance",
    location: "Remote",
    companyUrl: "https://weareseeders.navarrolajous.com",
    companyLogo: "/assets/companies/seeds.png",
    responsibilities: [
      "Built the Seeds marketing landing page from scratch and wired up a contact form delivering submissions via SMTP.",
      "Provisioned AWS hosting (S3 + CloudFront + Route 53) and a CircleCI deploy pipeline.",
    ],
    technologies: [
      "Nuxt",
      "Vue.js",
      "S3",
      "CloudFront",
      "Route 53",
      "SCSS",
      "CircleCI",
    ],
    banner: "/assets/seeds.png",
  },
];

/**
 * Skill categories with associated technologies.
 * Used by {@link generateLlmsTxt} and {@link generateLlmsFullTxt} for the Skills section.
 */
export const skills: { category: string; technologies: string[] }[] = [
  {
    category: "Product & Program",
    technologies: [
      "Roadmapping",
      "RFCs",
      "OKRs",
      "Stakeholder Management",
      "Partner Programs",
      "Linear",
      "Notion",
      "Figma",
    ],
  },
  {
    category: "Engineering",
    technologies: [
      "TypeScript",
      "Node.js",
      "NestJS",
      "Next.js",
      "React",
      "Prisma",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    category: "Platform & DevEx",
    technologies: [
      "SDK & API Design",
      "OpenAPI 3.0",
      "Mintlify",
      "Technical Docs",
      "DevRel",
      "Datadog",
    ],
  },
  {
    category: "Cloud",
    technologies: [
      "AWS ECS",
      "SQS",
      "SNS",
      "Lambda",
      "Docker",
      "GitHub Actions",
      "CI/CD",
    ],
  },
];
