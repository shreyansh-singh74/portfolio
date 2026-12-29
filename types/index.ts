export type TechItem = {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
};

export type StackGroup = {
  label: string;
  items: string[];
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

export type ProjectCategory = "Systems" | "AI & Voice" | "Web" | "Open Source";

export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectSpec = {
  kind: "vectorex" | "fastcrud" | "tcet" | "sahayak" | "ekg" | "verihub" | "bookmarkai" | "ragchat" | "algosensei";
  heading: string;
  lines: string[];
  accent: "primary" | "secondary";
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  role: string;
  status: string;
  summary: string;
  description: string;
  image?: string;
  imageAlt?: string;
  spec?: ProjectSpec;
  technologies: string[];
  highlights?: string[];
  metrics?: ProjectMetric[];
  githubUrl: string;
  liveUrl?: string;
  link?: { label: string; url: string };
  disclosure?: string;
  featured?: boolean;
};

export type NavLink = {
  href: string;
  label: string;
};

export type SocialLink = {
  name: string;
  username: string;
  url: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
  marker?: string;
};

export type FactRow = {
  label: string;
  value: string;
  detail: string;
  href?: string;
};

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
};
