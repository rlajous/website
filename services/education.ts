/**
 * @module services/education
 * @description Academic credentials data.
 * Consumed by the education pages, LLM text generation, and Schema.org structured data.
 */
import { Education } from "@/domains/Education";

/**
 * Academic degrees ordered by most recent first.
 * Rendered as {@link EducationCard} components on `/education` and as individual detail pages.
 */
export const education: Education[] = [
  {
    id: 1,
    slug: "msc-technikum-wien",
    updated: "2026-12-10",
    degree: "Master of Science in Engineering (MSc)",
    institution: "Fachhochschule Technikum Wien",
    period: "February 2022 — July 2023",
    location: "Vienna, Austria",
    institutionUrl: "https://www.technikum-wien.at",
    institutionLogo: "/assets/companies/technikum-wien.png",
    specialization: "Software Engineering",
    thesis: {
      title: "Zero-Knowledge Proof of owning a Non-Fungible Token (NFT) on the blockchain",
      description:
        "Research on proving ownership of an NFT without revealing which wallet owns it, using zk-SNARKs on Ethereum. I reviewed the state of the art, designed an architecture and built a working prototype for event invitations, then tested it with users and measured its performance.",
      link: "https://github.com/rlajous/MasterThesis",
      projectSlug: "master-thesis",
      pdf: "/assets/thesis/zero-knowledge-proof-nft-thesis.pdf",
    },
    technologies: [
      "Software Engineering",
      "Zero-Knowledge Proofs",
      "Blockchain",
      "NFTs",
      "Cryptography",
    ],
  },
  {
    id: 2,
    slug: "software-engineering-itba",
    updated: "2026-12-10",
    degree: "Software Engineering",
    institution: "Instituto Tecnológico de Buenos Aires (ITBA)",
    period: "July 2015 — July 2023",
    location: "Buenos Aires, Argentina",
    institutionUrl: "https://www.itba.edu.ar",
    institutionLogo: "/assets/companies/itba.png",
    assignments: [
      {
        course: "Compilers",
        title: "YMCA Compiler",
        description: "A compiler for a small matrix language, built with Lex and Yacc, that translates programs into C.",
        projectSlug: "ymca-compiler",
        year: "2018",
      },
      {
        course: "Operating Systems",
        title: "Complex-OS",
        description: "An x86-64 operating system with a scheduler, threads, a memory allocator, semaphores and a shell.",
        projectSlug: "complex-os",
        year: "2019",
      },
      {
        course: "Systems course",
        title: "Simple-SO",
        description: "An x86-64 kernel with a graphical shell, a graph command and exception handlers.",
        projectSlug: "simple-so",
        year: "2019",
      },
      {
        course: "Communication Protocols",
        title: "POP3 Proxy",
        description: "A POP3 proxy in C with non-blocking I/O, its own management protocol and a MIME filter.",
        projectSlug: "pop3-server",
        year: "2019",
      },
      {
        course: "Artificial Intelligence",
        title: "SIA Assignments",
        description: "Four group assignments in Java: Sokoban search, genetic algorithms and neural networks.",
        projectSlug: "sia-ai-assignments",
        year: "2020",
      },
      {
        course: "Networks",
        title: "Kubernetes Lab",
        description: "A Node.js REST API on a multi-node Kubernetes cluster, behind an nginx proxy.",
        projectSlug: "kubernetes",
        year: "2021",
      },
      {
        course: "Distributed Objects Programming",
        title: "Deployments and Hazelcast",
        description: "Two group assignments in Java. The first was a client, a server and a registry talking over the network. The second used Hazelcast, an in-memory data grid, to run queries over flight data on several nodes.",
        year: "2021",
      },
      {
        course: "Systems Simulation",
        title: "Five simulations and a final project",
        description: "Java simulations with visualizations: neighbour search with cells, event-driven particle dynamics, a solar system integrated with the Beeman method, people moving through a door, and a final project on a contractile particle model.",
        year: "2021",
      },
    ],
    technologies: [
      "Software Engineering",
      "Computer Science",
      "Algorithms",
      "Data Structures",
    ],
  },
  {
    id: 3,
    slug: "ux-ui-acamica",
    updated: "2026-12-16",
    degree: "UX/UI Design course",
    institution: "Acámica",
    period: "2020",
    location: "Remote",
    specialization: "UX/UI Design",
    coursework: [
      "User research: benchmarking, user personas, customer journey maps, insights and How Might We questions",
      "Designing and testing an MVP",
      "Heuristic evaluation and iterating on what testing showed",
      "Handing a design off to a development team",
    ],
    technologies: [
      "UX Research",
      "User Personas",
      "Customer Journey Mapping",
      "Heuristic Evaluation",
      "Information Architecture",
      "Design Handoff",
    ],
  },
];
