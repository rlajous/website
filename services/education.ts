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
    degree: "Software Engineering",
    institution: "Instituto Tecnológico de Buenos Aires (ITBA)",
    period: "July 2015 — July 2023",
    location: "Buenos Aires, Argentina",
    institutionUrl: "https://www.itba.edu.ar",
    institutionLogo: "/assets/companies/itba.png",
    technologies: [
      "Software Engineering",
      "Computer Science",
      "Algorithms",
      "Data Structures",
    ],
  },
];
