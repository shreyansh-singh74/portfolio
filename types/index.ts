// Experience Types
export type TechItem = {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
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

// Project Types
export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  bgColor: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
};

// Navigation Types
export type NavLink = {
  href: string;
  label: string;
};

// Social Types
export type SocialLink = {
  name: string;
  username: string;
  url: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
};

// Component Props Types
export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
};

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "hover" | "interactive";
};

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "success" | "warning" | "error";
  size?: "sm" | "md";
};
