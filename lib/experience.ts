import type { ComponentType } from "react";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiPostman,
  SiDjango,
  SiFastapi,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiRedux,
  SiAmazon,
  SiCodeforces,
  SiCplusplus,
} from "react-icons/si";

export type TechItem = {
  name: string;
  icon?: ComponentType<{ className?: string }>;
  image?: string;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  logo?: string;
  dates: string;
  location?: string;
  technologies: TechItem[];
  contributions: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "1",
    company: "Enpointe Global",
    role: "Software Development Engineer Intern",
    dates: "Jan 2026 - Present",
    location: "Hybrid (Mumbai, India)",
    technologies: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "Postman", icon: SiPostman },
      { name: "AWS", icon: SiAmazon },
    ],
    contributions: [
      "Building and scaling a full-stack event and ticketing platform serving Middle East markets.",
      "Developing responsive, SEO-optimized frontend interfaces using Next.js and TypeScript.",
      "Designing and integrating REST APIs to support booking flows, ticket generation, and dashboard operations.",
      "Improved landing page performance by ~40% using code splitting, lazy loading, and asset optimization.",
      "Collaborating on admin dashboard features including show management, booking status tracking, and analytics modules.",
      "Deploying and testing backend services with AWS and Postman to ensure reliability and performance.",
    ],
  },
  {
    id: "2",
    company: "Karma Niyati",
    role: "Full-Stack Developer Intern",
    dates: "Apr 2025 - May 2025",
    location: "Remote (India)",
    technologies: [
      { name: "React", icon: SiReact },
      { name: "FastAPI", icon: SiFastapi },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
    contributions: [
      "Built ValueCalc, an AI-powered sales automation platform that reduced manual workflow effort by 30%.",
      "Designed backend architecture and scalable FastAPI microservices, reducing API latency by 45%.",
      "Integrated RAG pipelines and LLM-based workflows to generate strategic business insights and automate sales content creation.",
      "Developed core full-stack features, collaborated directly with the founder, and delivered high-impact modules within tight timelines.",
    ],
  },
  {
    id: "3",
    company: "Shastra Coding Club, TCET",
    role: "Editorialist",
    dates: "Sept 2023 - Sept 2024",
    location: "Mumbai, India",
    technologies: [
      { name: "C++", icon: SiCplusplus },
      { name: "Data Structures & Algorithms", icon: SiCodeforces },
      { name: "Git", icon: SiGit },
    ],
    contributions: [
      "Authored detailed DSA editorials for competitive programming contests, breaking down optimal approaches and edge-case handling.",
      "Explained complex algorithmic concepts including dynamic programming, graph algorithms, and greedy strategies in a beginner-friendly format.",
      "Reviewed participant solutions and guided learners toward more optimal time and space complexity implementations.",
      "Contributed to strengthening the competitive coding culture within the campus community.",
    ],
  }
];
