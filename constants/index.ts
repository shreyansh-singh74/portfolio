import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import type { NavLink, SocialLink } from "@/types";

// Navigation
export const NAV_LINKS: readonly NavLink[] = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

// Tech Stack
export const TECH_STACK = [
  { name: "C++", image: "/languages/c++.svg" },
  { name: "Python", image: "/languages/python.svg" },
  { name: "TypeScript", image: "/languages/typescript.svg" },
  { name: "React", image: "/languages/react.svg" },
  { name: "Next.js", image: "/languages/NextJs.svg" },
  { name: "Tailwind", image: "/languages/tailwind.svg" },
  { name: "Node.js", image: "/languages/nodejs.svg" },
  { name: "Express", image: "/languages/express.svg" },
  { name: "Django", image: "/languages/django.svg" },
  { name: "FastAPI", image: "/languages/fastapi.svg" },
  { name: "Docker", image: "/languages/docker.svg" },
  { name: "Git", image: "/tools/git.svg" },
  { name: "GitHub", image: "/tools/github.svg" },
  { name: "Postman", image: "/tools/postman.svg" },
  { name: "Redis", image: "/tools/redis.svg" },
  { name: "Linux", image: "/tools/linux.svg" },
] as const;

// Social Links (single source of truth)
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    username: "shreyansh-singh74",
    image: "/tools/github.svg",
    url: "https://github.com/shreyansh-singh74",
  },
  {
    name: "LeetCode",
    username: "sriyanshdon2005",
    icon: SiLeetcode,
    url: "https://leetcode.com/u/sriyanshdon2005/",
  },
  {
    name: "LinkedIn",
    username: "shreyansh-singh-74",
    icon: FaLinkedin,
    url: "https://linkedin.com/in/shreyansh-singh-74",
  },
  {
    name: "X (Formerly Twitter)",
    username: "@ShreyanshWorks",
    icon: FaXTwitter,
    url: "https://x.com/ShreyanshWorks",
  },
];

// Site Metadata
export const SITE_NAME = "Shreyansh Singh";
