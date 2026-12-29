import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import type { FactRow, NavLink, SocialLink, StackGroup, TechItem } from "@/types";

export const SITE_NAME = "Shreyansh Singh";
export const SITE_URL = "https://www.shreyanshh.me";
export const CONTACT_EMAIL = "shreyansh.workid@gmail.com";
export const LOCATION = "Mumbai, India";

export const NAV_LINKS: readonly NavLink[] = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export const STACK_GROUPS: readonly StackGroup[] = [
  {
    label: "Languages",
    items: ["C++", "Python", "SQL", "JavaScript", "TypeScript", "HTML/CSS"],
  },
  {
    label: "Frameworks & APIs",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "React.js",
      "Next.js",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    label: "Databases & Retrieval",
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "DynamoDB",
      "ChromaDB",
      "Embeddings",
      "RAG",
    ],
  },
  {
    label: "Developer Tools",
    items: [
      "Linux",
      "Git",
      "Docker",
      "GitHub Actions (CI/CD)",
      "AWS (EC2, S3, Lambda)",
      "CMake",
      "CTest",
      "pytest",
    ],
  },
];

export const TECH_STACK: readonly TechItem[] = STACK_GROUPS.flatMap((group) =>
  group.items.map((name) => ({ name }))
);

export const PROFILE_FACTS: readonly FactRow[] = [
  {
    label: "Education",
    value: "B.E. Information Technology, CGPA 8.6/10",
    detail:
      "Thakur College of Engineering and Technology, Mumbai (2023 – 2027). Relevant coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks.",
  },
  {
    label: "LeetCode",
    value: "1,600+ solved · 1,746 contest rating",
    detail: "1,600+ DSA problems solved on LeetCode with a contest rating of 1,746.",
    href: "https://leetcode.com/u/sriyanshdon2005/",
  },
  {
    label: "Open source",
    value: "FastCRUD PR #309 (merged)",
    detail:
      "Type-aware cursor pagination validation merged into benavlabs/fastcrud (+687 / -8 lines across 8 files).",
    href: "https://github.com/shreyansh-singh74",
  },
  {
    label: "Recognition",
    value: "3rd of 259 teams, InnovGenius 2026",
    detail:
      "National-level ideathon organized by ACM-TCET and TCS. Editorialist at Shastra Coding Club (TCET), writing algorithm editorials and technical documentation.",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    username: "shreyansh-singh74",
    image: "/tools/github.svg",
    marker: "/github.svg",
    url: "https://github.com/shreyansh-singh74",
  },
  {
    name: "LeetCode",
    username: "sriyanshdon2005",
    icon: SiLeetcode,
    marker: "/leetcode.svg",
    url: "https://leetcode.com/u/sriyanshdon2005/",
  },
  {
    name: "LinkedIn",
    username: "shreyansh-singh74",
    icon: FaLinkedin,
    marker: "/linkedin.svg",
    url: "https://linkedin.com/in/shreyansh-singh74",
  },
  {
    name: "X",
    username: "@ShreyanshWorks",
    icon: FaXTwitter,
    marker: "/twitter.svg",
    url: "https://x.com/ShreyanshWorks",
  },
];
