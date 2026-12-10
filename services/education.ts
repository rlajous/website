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
        description: "A compiler for a matrix operations language, built with Lex and Yacc.",
        projectSlug: "ymca-compiler",
        year: "2018",
      },
      {
        course: "Operating Systems",
        title: "Complex-OS",
        description: "A small operating system in C and Assembly with its own kernel and bootloader.",
        projectSlug: "complex-os",
        year: "2019",
      },
      {
        course: "Computer Architecture",
        title: "Simple-SO",
        description: "A simpler kernel exploration in C and Assembly, for the architecture course.",
        projectSlug: "simple-so",
        year: "2019",
      },
      {
        course: "Communication Protocols",
        title: "POP-3 Server",
        description: "A POP3 mail server in C that handles several clients at once.",
        projectSlug: "pop3-server",
        year: "2019",
      },
      {
        course: "Artificial Intelligence",
        title: "SIA Assignments",
        description: "Four group assignments in Java on search, genetic algorithms and neural networks.",
        projectSlug: "sia-ai-assignments",
        year: "2020",
      },
      {
        course: "Networks",
        title: "Kubernetes Lab",
        description: "A three-node Kubernetes cluster running a REST API behind a proxy, with a step-by-step guide.",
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
];
