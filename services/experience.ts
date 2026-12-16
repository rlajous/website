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
      "Joined a team of two developers, later three, building Quipu Market, a marketplace on Angular and Firebase.",
      "Built the storefront flows in the first prototype (catalog, chat, ratings, buying) and then the Ionic admin dashboard where businesses manage products, categories, campaigns and transactions.",
      "Created a front-end design system from scratch as an Angular component library with a showcase app, so the team could reuse it across the apps.",
      "Set up CircleCI pipelines for the apps and recorded training videos so the rest of the team could use the library.",
    ],
    technologies: [
      "Angular",
      "Ionic",
      "NPM",
      "Firebase",
      "CircleCI",
      "CSS",
      "JavaScript",
      "CI/CD",
      "Library Development",
      "Front-end Design Systems",
    ],
    screenshots: [
      {
        title: "Marketplace",
        layout: "desktop",
        images: [
          { src: "/assets/quipu/home.jpg", alt: "Quipu Market home page with tabs for products, services and businesses", caption: "Home" },
        ],
      },
      {
        title: "In the app",
        layout: "phone",
        images: [
          { src: "/assets/quipu/businesses-map.jpg", alt: "Quipu Market businesses tab with a map of nearby businesses", caption: "Businesses on a map" },
          { src: "/assets/quipu/create-product.jpg", alt: "Quipu Market form to create a product with price, stock, offer and combo", caption: "Create a product" },
          { src: "/assets/quipu/ratings.jpg", alt: "Quipu Market ratings screen for a seller's products", caption: "Ratings" },
          { src: "/assets/quipu/price-offer.jpg", alt: "Quipu Market chat with a form to propose a lower price", caption: "Price offer in chat" },
        ],
      },
      {
        title: "Admin dashboard",
        layout: "desktop",
        images: [
          { src: "/assets/quipu/admin-overview.jpg", alt: "Quipu admin dashboard overview with transaction, business and user statistics", caption: "Overview" },
          { src: "/assets/quipu/admin-users.jpg", alt: "Quipu admin dashboard user table with campaign and balance columns", caption: "Users" },
          { src: "/assets/quipu/admin-products.jpg", alt: "Quipu admin dashboard product table with inventory, rating and sales", caption: "Products" },
          { src: "/assets/quipu/admin-business.jpg", alt: "Quipu admin dashboard business detail drawer with its products and block or validate buttons", caption: "Business detail" },
          { src: "/assets/quipu/admin-create-campaign.jpg", alt: "Quipu admin dashboard form to create a campaign with usage conditions and assignment rules", caption: "Create a campaign" },
        ],
      },
    ],
    screenshotsNote:
      "Screenshots come from the 2020 front end I worked on. The storefront runs with test data and the admin dashboard with fictional demo data.",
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
      "Worked on the server-side rendered Nuxt web apps for mobile and desktop of a flight and hotel search site: landing, hotel and FAQ pages, SEO markup, sitemaps and translations, including Portuguese.",
      "Added hotel views and queries to the GraphQL API behind the apps, including weather data for destinations.",
      "Integrated five external APIs and wrote crawlers and parsers for flight and hotel providers, with unit tests.",
      "Wrote scheduled jobs that collect installment prices and match cities across providers.",
    ],
    technologies: [
      "Nuxt.js",
      "Vue.js",
      "Node.js",
      "GraphQL",
      "Express",
      "Jenkins",
      "Mocha",
      "SEO",
      "APIs",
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
      "Shipped client front ends at a software agency, moving between Angular, React and Vue.js projects, with some React Native.",
      "Contributed to the agency's React project generator, the starting template for new React projects with linting, CI and docs already set up.",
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
    slug: "ceibo",
    position: "Founder",
    company: "Ceibo",
    companyLogo: "/assets/companies/ceibo.png",
    period: "June 2025 — Present",
    type: "startup",
    location: "Remote",
    companyUrl: "https://www.ceibo.me",
    responsibilities: [
      "Founded Ceibo, a travel app that tells you the entry requirements for a trip from official sources and offers curated audio walking tours of cities. I build it with a designer.",
      "Built the entry-requirements engine: given a passport and a destination, with connections, it lists what you need. An admin review step will not mark a requirement as verified without an official source.",
      "Made curated audio walking tours with narration in several languages that play offline in the app.",
      {
        text: "Shipped the iOS and Android app (Expo and React Native, with over-the-air updates), plus the web app, an admin, a creators portal and a developer portal.",
        evidence: [
          { label: "App Store", url: "https://apps.apple.com/app/id6772188640" },
          { label: "Google Play", url: "https://play.google.com/store/apps/details?id=me.ceibo.travel" },
        ],
      },
      {
        text: "Opened a public developer API with keys, plans and quotas, and a Connect to Claude integration.",
        evidence: [{ label: "Docs", url: "https://docs.ceibo.me" }],
      },
      "Run the infrastructure as code with AWS CDK: the API on ECS behind CloudFront and WAF, Lambda workers, Bedrock, SES and S3, released through CodeBuild and CodePipeline.",
    ],
    technologies: [
      "TypeScript",
      "NestJS",
      "Next.js",
      "React Native",
      "Expo",
      "PostgreSQL",
      "AWS",
      "AWS CDK",
      "Vercel",
      "Turborepo",
      "Sentry",
      "PostHog",
    ],
    summary:
      "Founder of Ceibo, a travel app with entry requirements from official sources and curated audio walking tours. Live on the App Store and Google Play, with a public developer API.",
    updated: "2026-12-15",
    highlights: [
      { value: "240", label: "Destinations" },
      { value: "2.0.1", label: "App version on the App Store and Google Play" },
    ],
  },
  {
    id: 2,
    slug: "dome",
    position: "Founding Engineer",
    company: "Dome",
    companyLogo: "/assets/companies/dome.png",
    period: "April 2022 — early 2023",
    type: "startup",
    location: "Remote",
    responsibilities: [
      "Joined as founding engineer and led the technical side with three developers, working with a designer, a product lead, and the CEO.",
      "Helped build a web3 social network where members showed their NFTs and POAPs, and communities gated access by what members held.",
      "Built the infrastructure: CI/CD with AWS CodeBuild and Docker, deployment on Elastic Beanstalk, and cron jobs on AWS Lambda.",
      "Set up the API foundations, including Swagger docs, health checks, linting, and pull request standards, and wrote the analytics backend.",
      "Integrated Polygon NFTs, token balances, and Lens following, and handled hiring, design reviews, and team management.",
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
      "PostgreSQL",
      "Docker",
      "Serverless",
    ],
    summary:
      "Founding engineer at Dome (2022), a web3 social network for on-chain communities. Led the technical team and built the infrastructure. With screenshots and a live demo.",
    ogImage: "/assets/dome/og.jpg",
    demos: [{ label: "Live demo", url: "https://dome.navarrolajous.com" }],
    updated: "2026-12-14",
    highlights: [
      { value: "10", label: "Months as founding engineer" },
      { value: "7", label: "People on the team" },
      { value: "3", label: "Developers I led" },
      { value: "72", label: "Endpoints in the team API" },
    ],
    story: [
      {
        title: "The product",
        paragraphs: [
          "Dome gave on-chain communities one place to live. Members connected a wallet and built a public profile with their NFTs, POAPs, and DAOs. Communities got a directory of their members.",
          "The team reached out while I was bidding on a token project for another company. We were seven: a designer, a CEO, a product lead, and four developers, me included.",
        ],
      },
      {
        title: "How it worked",
        paragraphs: [
          "There were no passwords. The backend issued a one-time code, the member signed it with their wallet, and the code rotated after every login.",
        ],
        flows: [
          {
            label: "Member",
            steps: [
              "Connect a wallet",
              "Sign a message to log in",
              "Pick your NFTs, POAPs, and DAOs",
              "Share your public profile",
            ],
          },
          {
            label: "Community",
            steps: [
              "Sign in with Twitter",
              "Set access requirements: an NFT, a POAP, or a token",
              "Members join if they meet them",
              "Browse the member directory",
            ],
          },
        ],
      },
      {
        title: "My part",
        paragraphs: [
          "I led the technical team and worked on product, design reviews, and hiring. On the code side I owned the infrastructure and the analytics backend.",
          "Two Lambda jobs ran every 10 minutes and checked that members still owned the NFTs and POAPs on their profiles. The backend also recorded sessions, visits, and events. The community dashboard was not built.",
        ],
        flows: [
          {
            label: "Deploy",
            steps: [
              "CodeBuild builds a Docker image",
              "Push the image to ECR",
              "Run it on Elastic Beanstalk",
            ],
          },
        ],
      },
      {
        title: "Takeaways",
        paragraphs: [
          "The hardest part was the on-chain infrastructure, and it is what I still use most.",
          "We launched on July 17, 2022 and took communities to production on December 21. Over the holidays users were not engaging, and in early 2023 we cut costs, including the analytics dashboard and the Lambda jobs, as the project wound down. Looking back, I am not sure we picked the best niche.",
        ],
      },
    ],
    screenshots: [
      {
        title: "Landing and sign-up",
        layout: "desktop",
        images: [
          { src: "/assets/dome/landing-members.jpg", alt: "Dome landing page for members", caption: "Landing page" },
          { src: "/assets/dome/wallet.jpg", alt: "Dome wallet connection options", caption: "Connect a wallet" },
        ],
      },
      {
        title: "Onboarding and profile",
        layout: "desktop",
        images: [
          { src: "/assets/dome/onboarding-profile.jpg", alt: "Dome onboarding step to set up a profile", caption: "Profile setup" },
          { src: "/assets/dome/onboarding-nfts.jpg", alt: "Dome onboarding step to pick NFTs", caption: "Pick your NFTs" },
          { src: "/assets/dome/profile.jpg", alt: "Dome public profile with floating NFTs, links, and DAOs", caption: "Public profile" },
          { src: "/assets/dome/profile-dense.jpg", alt: "Dome public profile of a community member with DAO chips and social links", caption: "A member profile with DAOs and links" },
        ],
      },
      {
        title: "Communities",
        layout: "desktop",
        images: [
          { src: "/assets/dome/landing-communities.jpg", alt: "Dome landing page for communities", caption: "For communities" },
          { src: "/assets/dome/community.jpg", alt: "Dome community page with an about section", caption: "Community page" },
          { src: "/assets/dome/directory.jpg", alt: "Dome community member directory with filters", caption: "Member directory" },
          { src: "/assets/dome/community-directory-filtered.jpg", alt: "Dome community directory filtered by an event POAP, with the POAP filter open", caption: "Filtering the directory by POAP" },
          { src: "/assets/dome/community-cono-sur.jpg", alt: "Dome community page for a Latin American builders group", caption: "Another community page" },
          { src: "/assets/dome/access.jpg", alt: "Dome community settings for access requirements", caption: "Access requirements" },
          { src: "/assets/dome/community-list.jpg", alt: "Dome explore window listing the communities a member joined", caption: "Communities a member belongs to" },
        ],
      },
    ],
    screenshotsNote:
      "Screenshots and demo come from the original frontend. The NFTs and POAPs are real examples from my public wallet. Communities, people and DAOs are invented demo data. The demo has no backend, and it comes with a guide: tasks that tick off as you try them, a switch between a collector and a newcomer wallet, and pins to leave comments. A team built Dome; the text above says which part was mine.",
  },
  {
    id: 3,
    slug: "ploti",
    position: "Co-founder",
    company: "Ploti",
    companyLogo: "/assets/companies/ploti.png",
    period: "July 2018 — November 2019",
    type: "startup",
    location: "Buenos Aires, Argentina",
    responsibilities: [
      "Co-founded Ploti and led product and engineering for a team of three developers. Ran campaigns for paying clients.",
      "Led development of the React Native driver app, brand dashboard, landing page, and an Express + PostgreSQL API on AWS.",
      "Wrote most of the brand dashboard, including campaign stats, vehicle lists, route maps, and heat maps.",
      "Put GPS trackers in campaign cars and used nearby Bluetooth and Wi-Fi signals, Google Maps, and city data to estimate ad impressions.",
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
      "Co-founded Ploti, a car-wrap advertising startup. Drivers earned money on their usual trips, and brands got reports with estimated impressions.",
    ogImage: "/assets/ploti/og.jpg",
    updated: "2026-12-08",
    demos: [
      { label: "Landing page", url: "https://ploti.navarrolajous.com" },
      { label: "Brand dashboard", url: "https://ploti-empresas.navarrolajous.com" },
      { label: "Driver app", url: "https://ploti-app.navarrolajous.com" },
    ],
    highlights: [
      { value: "6", label: "Core team members" },
      { value: "3", label: "Developers I led" },
      { value: "3", label: "Driver app, brand dashboard, and landing page" },
      { value: "17", label: "Months as co-founder" },
    ],
    story: [
      {
        title: "The product",
        paragraphs: [
          "Ploti paid drivers, mostly ride-hailing drivers, to carry ads on trips they already made. Brands got reports with estimated impressions.",
          "A co-founder brought the idea, inspired by US companies like Wrapify and Carvertise. Ploti comes from the Argentine Spanish verb \"plotear\", meaning to wrap a car.",
        ],
      },
      {
        title: "How it worked",
        paragraphs: [
          "We paid for the wraps, and our crew installed them.",
        ],
        flows: [
          {
            label: "Driver",
            steps: [
              "Sign up and share your routes",
              "Accept a campaign",
              "Have our crew wrap your car and install a tracker",
              "Drive as usual and get paid",
            ],
          },
          {
            label: "Brand",
            steps: [
              "Sign up and get a dashboard",
              "Manage the campaign drivers",
              "View routes and estimated impressions",
              "Check projections",
            ],
          },
        ],
      },
      {
        title: "Measuring impressions",
        paragraphs: [],
        flows: [
          {
            label: "From the street to the report",
            steps: [
              "Detect nearby Bluetooth and Wi-Fi signals",
              "Compare them with Google Maps data",
              "Compare them with Buenos Aires city government data",
              "Report estimated impressions to the brand",
            ],
          },
        ],
      },
      {
        title: "Takeaways",
        paragraphs: [
          "Selling was harder than building, even though the driver app was our hardest build.",
          "I left in November 2019. Ploti shut down during the pandemic, but I still think the idea works.",
        ],
      },
    ],
    screenshots: [
      {
        title: "Driver app",
        layout: "phone",
        images: [
          { src: "/assets/ploti/app-register.jpg", alt: "Ploti: account registration form", caption: "Sign up" },
          { src: "/assets/ploti/app-documents.jpg", alt: "Ploti: driver document upload step", caption: "Documents" },
          { src: "/assets/ploti/app-vehicle.jpg", alt: "Ploti: vehicle details step", caption: "Your car" },
          { src: "/assets/ploti/app-home.jpg", alt: "Ploti: home asking the driver to record a route", caption: "Record your route" },
          { src: "/assets/ploti/app-recording.jpg", alt: "Ploti screen prompting the driver to drive 50 km", caption: "Drive to unlock campaigns" },
          { src: "/assets/ploti/app-ready.jpg", alt: "Ploti: route confirmed and campaigns ready", caption: "Route ready" },
          { src: "/assets/ploti/app-campaigns.jpg", alt: "Ploti: list of available campaigns", caption: "Available campaigns" },
          { src: "/assets/ploti/app-detail.jpg", alt: "Ploti: campaign detail with wrap type, duration and payment", caption: "Campaign detail" },
          { src: "/assets/ploti/app-wrap.jpg", alt: "Ploti: choice between wrap sizes", caption: "Choose the wrap" },
          { src: "/assets/ploti/app-assigned.jpg", alt: "Ploti: home after applying to a campaign", caption: "Applied" },
          { src: "/assets/ploti/app-earnings.jpg", alt: "Ploti earnings screen showing distance driven and money earned", caption: "Earnings" },
          { src: "/assets/ploti/app-menu.jpg", alt: "Ploti: app side menu", caption: "Menu" },
        ],
      },
      {
        title: "Brand dashboard",
        layout: "desktop",
        images: [
          { src: "/assets/ploti/company-stats.jpg", alt: "Ploti campaign charts for distance driven and estimated impressions", caption: "Campaign statistics" },
          { src: "/assets/ploti/company-cars.jpg", alt: "Ploti: table of vehicles in a campaign", caption: "Vehicles in the campaign" },
          { src: "/assets/ploti/company-heatmap.jpg", alt: "Ploti: heat map of where the campaign cars drove", caption: "Heat map" },
          { src: "/assets/ploti/company-routes.jpg", alt: "Ploti: map of the routes driven", caption: "Routes" },
          { src: "/assets/ploti/company-areas.jpg", alt: "Ploti: panel to draw a campaign area and set its price", caption: "Campaign areas and pricing" },
        ],
      },
      {
        title: "Landing page",
        layout: "desktop",
        images: [
          { src: "/assets/ploti/landing.jpg", alt: "Ploti: landing page for drivers: earn money while you drive", caption: "For drivers" },
          { src: "/assets/ploti/landing-companies.jpg", alt: "Ploti: landing page for companies: take your brand to the street", caption: "For companies" },
        ],
      },
    ],
    screenshotsNote: "Screenshots and demos use demo data and fictional brands. The demos have no backend.",
  },
];

/**
 * Freelance client engagements ordered by most recent first.
 * Rendered on the Freelance tab of `/experience`.
 */
export const freelance: Experience[] = [
  {
    id: 1,
    slug: "nonco-ducks",
    position: "Holder Portals",
    company: "Nonconformist Ducks",
    period: "2022",
    type: "freelance",
    location: "Remote",
    companyUrl: "https://duckwards.nonconformistducks.com",
    companyLogo: "/assets/companies/nonco-ducks.png",
    responsibilities: [
      "Built the front end of Duckwards, where holders of the Nonconformist Ducks NFT collection sign in with their wallet, see their ducks and badges, and claim royalty rewards with a Merkle proof.",
      "Built Upside Ducks, a portal where holders approve their OG and Hell Ducks and send them through a smart contract, with each approval step guided one at a time.",
      "Connected both apps to the project's API and to the Ethereum contracts with web3.js, and read the holdings of the second collection from the OpenSea API.",
      "Worked with one other front-end developer. Both apps are live, and I rebuilt each as a demo with sample data and a guide.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Web3.js",
      "Web3Modal",
      "WalletConnect",
      "Tailwind CSS",
      "Material UI",
      "OpenSea API",
    ],
    banner: "/assets/nonco-ducks/duckwards.jpg",
    demos: [
      { label: "Duckwards demo", url: "https://duckwards-demo.navarrolajous.com" },
      { label: "Upside Ducks demo", url: "https://upside-ducks.navarrolajous.com" },
    ],
    demosNote: "Sample ducks and balances, no wallet or backend. The collection and its art belong to Nonconformist Ducks.",
    screenshots: [
      {
        title: "Holder portals",
        layout: "desktop",
        images: [
          { src: "/assets/nonco-ducks/duckwards.jpg", alt: "Duckwards sign-in screen with a Connect Wallet button over a forest scene", caption: "Duckwards, the royalties portal" },
          { src: "/assets/nonco-ducks/upside.jpg", alt: "Upside Ducks sign-in screen with a Connect Wallet button over a night sky", caption: "Upside Ducks, the portal" },
        ],
      },
    ],
    screenshotsNote: "Both portals need a wallet that holds a duck, so these are the sign-in screens.",
  },
  {
    id: 2,
    slug: "eggs-mint-site",
    position: "NFT Mint Site",
    company: "Eggs",
    period: "2022",
    type: "freelance",
    location: "Remote",
    responsibilities: [
      "Built the front end of the mint site for the Eggs NFT collection: wallet connection, the mint transaction, a sold-out state, and links to the transaction on Etherscan and the collection on OpenSea.",
      "Added an allowlist step, where the site checks the connected address against a list of approved addresses with proofs before minting.",
      "Worked with one other front-end developer.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Web3.js",
      "Web3Modal",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    id: 3,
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
    id: 4,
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
    id: 5,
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
