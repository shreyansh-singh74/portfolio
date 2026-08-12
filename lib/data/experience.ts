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
      { name: "MySQL", icon: SiMysql },
      { name: "Postman", image: "/tools/postman.svg" },
      { name: "Redis", image: "/tools/redis.svg" },
      { name: "Linux", image: "/tools/linux.svg" },
      { name: "Docker", image: "/languages/docker.svg" },
      { name: "Git", image: "/tools/git.svg" },
    ],
    contributions: [
      "Designed and implemented 20+ RESTful APIs for a cinema booking platform serving 20,000+ users under concurrent load, following software engineering best practices.",
      "Optimized MySQL query performance through table partitioning and indexing, reducing data fetch latency by 80% while improving scalability for real-time booking workloads.",
      "Applied secure coding practices by auditing 40+ production APIs, implementing parameterized SQL queries, schema validation, and input sanitization to eliminate SQL injection and type validation vulnerabilities.",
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
      "Built ValueCalc, an AI-powered sales automation platform that automated repetitive workflows and improved operational efficiency by 30%.",
      "Designed scalable FastAPI microservices following modular software architecture principles, reducing request latency by 45%.",
      "Integrated RAG pipelines and LLMs to generate strategic business insights, reducing manual content creation for sales teams.",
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
