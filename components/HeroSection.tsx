"use client";

import Link from "next/link";
import {
  SiCplusplus,
  SiPython,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiLangchain,
  SiGoogle,
  SiDocker,
  SiLinux,
  SiGit,
  SiGithubactions,
  SiPostman,
  SiCloudinary,
  SiEslint,
  SiPrettier,
  SiSelenium,
} from "react-icons/si";

import { dancing } from "../fonts";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { TbApi } from "react-icons/tb";
import { HiOutlineServerStack } from "react-icons/hi2";
import { PiPalette } from "react-icons/pi";
import { FiFileText } from "react-icons/fi";
import { FiArrowRight, FiMail, FiChevronDown } from "react-icons/fi";

export default function HeroSection() {
  const techStack = [
    // Languages
    { name: "C++", icon: SiCplusplus },
    { name: "Python", icon: SiPython },
    { name: "TypeScript", icon: SiTypescript },

    // Frontend
    { name: "React.js", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Shadcn/UI", icon: SiShadcnui },

    // Backend
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express.js", icon: SiExpress },
    { name: "Django", icon: SiDjango },
    { name: "FastAPI", icon: SiFastapi },
    { name: "REST APIs", icon: TbApi },
    { name: "Microservices", icon: HiOutlineServerStack },
    { name: "Caching", icon: SiRedis },
    { name: "Queues", icon: HiOutlineServerStack },
    { name: "Load Balancing", icon: HiOutlineServerStack },

    // Databases
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MySQL", icon: SiMysql },
    { name: "MongoDB", icon: SiMongodb },
    { name: "Redis", icon: SiRedis },

    // AI Tools
    { name: "LangChain", icon: SiLangchain },
    { name: "Gemini", icon: SiGoogle },

    // DevOps & Cloud
    { name: "Docker", icon: SiDocker },
    { name: "Linux", icon: SiLinux },
    { name: "Git", icon: SiGit },
    { name: "GitHub", icon: FaGithub },
    { name: "GitHub Actions", icon: SiGithubactions },

    // Tools
    { name: "Postman", icon: SiPostman },
    { name: "Cloudinary", icon: SiCloudinary },
    { name: "ESLint", icon: SiEslint },
    { name: "Prettier", icon: SiPrettier },
    { name: "Selenium", icon: SiSelenium },
  ];

  const socialLinks = [
    {
      href: "https://github.com/shreyansh-singh74",
      icon: FaGithub,
      label: "GitHub",
    },
    {
      href: "https://linkedin.com/in/shreyansh-singh-74",
      icon: FaLinkedin,
      label: "LinkedIn",
    },
    {
      href: "mailto:singhshreyansh9324@gmail.com",
      icon: CiMail,
      label: "Email",
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div className="w-full max-w-xs sm:max-w-md md:max-w-2xl ">
        <div className="flex">
          {/* Profile Avatar */}
          <div className="mb-8">
            <div className="relative w-24 h-24 md:w-32 md:h-32">
              <div className="absolute inset-0 rounded-full border-4 border-yellow-400/50 animate-pulse"></div>
              <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-400/20 flex items-center justify-center overflow-hidden backdrop-blur-sm border-2 border-foreground/10">
                <div className="text-5xl md:text-6xl">👤</div>
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <p className="text-[5px]  xs:text-base sm:text-xl md:text-4xl lg:text-4xl font-bold mb-4 sm:mb-6  pl-5 pt-10 text-center">
            <span className={`block text-foreground ${dancing.className}`}>
              <div className="flex text-foreground/50 items-center gap-1 text-2xl">
                Namaste{"       "}
                <span className="pt-1">
                  <span className="text-4xl">
                    <img src="/namaste.svg" alt="Namaste" className="w-8 h-8 inline-block align-middle mb-3" />
                  </span>
                </span>,{"       "}
                I&apos;m
              </div>
            </span>
            <span className="block font-semibold -mt-3">
              Shreyansh Singh
            </span>
          </p>
        </div>

        {/* Description */}
        <div className="space-y-6 text-lg md:text-xl text-foreground/70 leading-relaxed mb-8">
          <p>
            I build interactive web applications using modern technologies, with
            a focus on{" "}
            <span className="text-foreground font-semibold inline-flex items-center gap-1">
              <PiPalette className="w-4 h-4" />
              UI design
            </span>{" "}
            and exceptional user experiences.
          </p>
        </div>

        {/* Technology Stack */}
        <div className="mb-10">
          <p className="text-sm text-foreground/60 mb-4 font-medium">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 rounded-lg text-sm font-medium transition-all duration-200 group"
                >
                  <Icon className="w-4 h-4 text-foreground/70 group-hover:text-foreground transition-colors" />
                  <span>{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background hover:bg-foreground/90 rounded-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <FiFileText className="w-5 h-5" />
            View Projects
            <FiArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 rounded-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <FiMail className="w-5 h-5" />
            Get In Touch
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          <span className="text-sm text-foreground/60 font-medium">
            Connect:
          </span>
          <div className="flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 text-foreground/70 hover:text-foreground transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <FiChevronDown className="w-6 h-6 text-foreground/40" />
      </div>
    </section>
  );
}
