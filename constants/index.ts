// Navigation
export const NAV_LINKS = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

// Theme
export const THEME_COLORS = {
  light: {
    background: "#ffffff",
    foreground: "#171717",
  },
  dark: {
    background: "#0a0a0a",
    foreground: "#ededed",
  },
} as const;

// Tech Stack
export const HIGHLIGHTED_TECHS = [
  { name: "React", image: "/languages/react.svg" },
  { name: "NextJS", image: "/languages/NextJs.svg" },
  { name: "TailwindCSS", image: "/languages/tailwind.svg" },
  { name: "TypeScript", image: "/languages/typescript.svg" },
  { name: "NodeJS", image: "/languages/nodejs.svg" },
] as const;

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

// Social Links
export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: "https://github.com",
    icon: "FiGithub",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com",
    icon: "FiLinkedin",
  },
  {
    name: "Twitter",
    url: "https://twitter.com",
    icon: "FiTwitter",
  },
] as const;

// Site Metadata
export const SITE_NAME = "Shreyansh Singh";
export const SITE_DESCRIPTION = "Full Stack Developer & AI Enthusiast";
export const SITE_URL = "https://shreyansh.dev";

// Animation
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;
