import { SiMysql, SiMongodb, SiPostgresql, SiCodeforces } from "react-icons/si";
import type { ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
  {
    id: "1",
    company: "Enpointe Global",
    role: "Software Developer Intern",
    logo: "/enpointe_io_logo.jpg",
    dates: "Jan 2026 – Jun 2026",
    location: "Mumbai (Hybrid)",
    technologies: [
      { name: "Node.js", image: "/languages/nodejs.svg" },
      { name: "Express", image: "/languages/express.svg" },
      { name: "React.js", image: "/languages/react.svg" },
      { name: "MySQL", icon: SiMysql },
      { name: "Docker", image: "/languages/docker.svg" },
      { name: "Linux", image: "/tools/linux.svg" },
      { name: "Git", image: "/tools/git.svg" },
      { name: "Postman", image: "/tools/postman.svg" },
    ],
    contributions: [
      "Reduced report load times from 15–20 seconds to about 2 seconds on a cinema-ticketing platform by partitioning MySQL tables by date and optimizing date-range queries.",
      "Audited Node.js APIs and resolved SQL injection and input-validation vulnerabilities using parameterized queries, schema validation, and input sanitization.",
      "Fixed data and rendering errors in 100+ Excel and PDF reports across React.js, Node.js, and MySQL.",
    ],
  },
  {
    id: "2",
    company: "Karma Niyati",
    role: "Full-Stack Developer",
    dates: "Mar 2025 – May 2025",
    location: "Mumbai (Remote)",
    technologies: [
      { name: "FastAPI", image: "/languages/fastapi.svg" },
      { name: "Python", image: "/languages/python.svg" },
      { name: "React", image: "/languages/react.svg" },
      { name: "ChromaDB" },
      { name: "Gemini 2.0 Flash" },
      { name: "Sentence Transformers" },
      { name: "PyMuPDF" },
      { name: "Tesseract OCR" },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
    contributions: [
      "Built and deployed ValuCalc, a RAG-based sales intelligence tool using React, FastAPI, ChromaDB, and Gemini 2.0 Flash to generate sales pitches, SWOT assessments, and ROI analyses from client documents.",
      "Extracted text from PDFs, DOCX files, and scans using PyMuPDF and Tesseract OCR, then indexed document chunks in ChromaDB using Sentence Transformers embeddings.",
      "Calculated ROI in Python and flagged missing inputs before generating AI-assisted reports.",
    ],
  },
  {
    id: "3",
    company: "Shastra Coding Club, TCET",
    role: "Editorialist",
    dates: "Sep 2023 – Sep 2024",
    location: "Mumbai",
    technologies: [
      { name: "C++", image: "/languages/c++.svg" },
      { name: "Data Structures & Algorithms", icon: SiCodeforces },
      { name: "Git", image: "/tools/git.svg" },
    ],
    contributions: [
      "Wrote algorithm editorials and technical documentation for campus programming contests, covering dynamic programming, graph algorithms, greedy strategies, and edge cases.",
      "Reviewed participant submissions and suggested improvements toward tighter time and space complexity.",
    ],
  },
];
