import {
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiCodeforces,
} from "react-icons/si";
import type { ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
  {
    id: "1",
    company: "Enpointe Global",
    role: "Software Developer Intern",
    logo: "/enpointe_io_logo.jpg",
    dates: "Jan 2026 - Jun 2026",
    location: "Hybrid (Mumbai, India)",
    technologies: [
      { name: "Node.js", image: "/languages/nodejs.svg" },
      { name: "Express", image: "/languages/express.svg" },
      { name: "MySQL", icon: SiMysql },
      { name: "Postman", image: "/tools/postman.svg" },
      { name: "Redis", image: "/tools/redis.svg" },
      { name: "Linux", image: "/tools/linux.svg" },
      { name: "Docker", image: "/languages/docker.svg" },
      { name: "Git", image: "/tools/git.svg" },
    ],
    contributions: [
      "Built and shipped 20+ RESTful APIs on Node.js and Express for a cinema booking platform serving 20,000+ users under concurrent seat-selection load.",
      "Cut data-fetch latency by 80% by partitioning and indexing high-volume MySQL tables, sustaining real-time seat-availability queries through peak booking windows.",
      "Added a Redis caching layer for showtime and seat-map reads, cutting repeat database round-trips on the hottest endpoints.",
      "Hardened 40+ production APIs in a security audit — parameterized SQL, schema validation and input sanitization — closing SQL injection and type-validation vulnerabilities.",
    ],
  },
  {
    id: "2",
    company: "Karma Niyati",
    role: "Full-Stack Developer Intern",
    dates: "Mar 2025 - May 2025",
    location: "Remote (Mumbai, India)",
    technologies: [
      { name: "React", image: "/languages/react.svg" },
      { name: "FastAPI", image: "/languages/fastapi.svg" },
      { name: "Python", image: "/languages/python.svg" },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
    contributions: [
      "Built ValueCalc, an AI sales-automation platform that replaced manual lead research and proposal drafting, cutting repetitive analyst workflow time by 30%.",
      "Designed modular FastAPI microservices with async request handling, reducing request latency by 45%.",
      "Built RAG pipelines over client and market data with LLM summarization, generating strategic account insights that replaced hand-written sales briefs.",
    ],
  },
  {
    id: "3",
    company: "Shastra Coding Club, TCET",
    role: "Editorialist",
    dates: "Sept 2023 - Sept 2024",
    location: "Mumbai, India",
    technologies: [
      { name: "C++", image: "/languages/c++.svg" },
      { name: "Data Structures & Algorithms", icon: SiCodeforces },
      { name: "Git", image: "/tools/git.svg" },
    ],
    contributions: [
      "Authored detailed DSA editorials for competitive programming contests, breaking down optimal approaches and edge-case handling.",
      "Explained complex algorithmic concepts including dynamic programming, graph algorithms, and greedy strategies in a beginner-friendly format.",
      "Reviewed participant solutions and guided learners toward more optimal time and space complexity implementations.",
      "Contributed to strengthening the competitive coding culture within the campus community.",
    ],
  }
];
