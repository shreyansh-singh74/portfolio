"use client";

import Link from "next/link";
import Img_Shreyansh_Light from "../public/light.svg";
import Img_Shreyansh_Dark from "../public/dark.svg";
import {
  SiNodedotjs,
  SiCloudinary,
  SiEslint,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { FiArrowRight, FiChevronDown, FiSettings } from "react-icons/fi";
import { featuredProjects } from "@/lib/projects";
import { MdVerified } from "react-icons/md";
import { HiMiniSpeakerWave } from "react-icons/hi2";
import Image from "next/image";

export default function HeroSection() {
  const stack: { name: string; icon?: React.ComponentType<{ className?: string }>; image?: string }[] = [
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
    { name: "Cloudinary", icon: SiCloudinary },
    { name: "Redis", image: "/tools/redis.svg" },
    { name: "Linux", image: "/tools/linux.svg" },
    { name: "ESLint", icon: SiEslint },
  ];

  const highlightedTechs: { name: string; icon?: React.ComponentType<{ className?: string }>; image?: string }[] = [
    { name: "React", image: "/languages/react.svg" },
    { name: "NextJS", image: "/languages/NextJs.svg" },
    { name: "TailwindCSS", image: "/languages/tailwind.svg" },
    { name: "TypeScript", image: "/languages/typescript.svg" },
    { name: "NodeJS", image: "/languages/nodejs.svg" },
  ];

  const socialLinks: { href: string; label: string; icon?: React.ComponentType<{ className?: string }>; image?: string }[] = [
    {
      href: "https://github.com/shreyansh-singh74",
      image: "/tools/github.svg",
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
    <section className="flex items-center justify-center relative py-10">
      <div className="w-full max-w-lg sm:max-w-lg md:max-w-2xl lg:max-w-[832px]">
        {/* ── Hero Profile Card ── */}
        <div className="mb-8 w-full rounded-2xl overflow-hidden border border-foreground/10"
          style={{
            background: "repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 10px, transparent 10px, transparent 20px), var(--background)",
          }}
        >
          <div className="flex items-stretch">

            {/* Left — Avatar column */}
            <div className="flex items-center justify-center p-2 pr-0 shrink-0">
              <div className="relative">
                <div className="w-70 h-70 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-foreground/20 shadow-xl">
                  <Image
                    src={Img_Shreyansh_Light}
                    alt="Shreyansh Singh"
                    width={140}
                    height={140}
                    className="w-full h-full rounded-full dark:hidden"
                  />
                  <Image
                    src={Img_Shreyansh_Dark}
                    alt="Shreyansh Singh"
                    width={140}
                    height={140}
                    className="hidden w-full h-full rounded-full dark:block"
                  />
                </div>
              </div>
            </div>

            {/* Vertical separator */}
            <div className="w-px bg-foreground/10 mx-6 my-4 self-stretch" />

            {/* Right — Info column */}
            <div className="flex flex-col justify-center flex-1 py-5 pr-6">

              {/* Top: name + badges */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                    Shreyansh Singh
                  </span>
                  <MdVerified className="w-5 h-5 text-blue-500 shrink-0" title="Verified" />
                  <HiMiniSpeakerWave
                    className="w-4 h-4 text-foreground/40 hover:text-foreground/80 cursor-pointer transition-colors shrink-0"
                    title="Pronounce"
                  />
                </div>
                <button
                  className="p-1.5 rounded-lg text-foreground/30 hover:text-foreground/70 hover:bg-foreground/10 transition-all"
                  aria-label="Settings"
                >
                  <FiSettings className="w-4 h-4" />
                </button>
              </div>

              {/* Role tags */}
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-sm font-medium text-foreground/60">Full Stack Dev</span>
                <span className="text-foreground/20">|</span>
                <span className="text-sm font-medium text-foreground/60">AI</span>
              </div>

              {/* Horizontal divider */}
              <div className="border-t border-foreground/10 my-4" />

              {/* Tagline */}
              <p className="text-sm md:text-base text-foreground/50 leading-relaxed">
                <span className="text-foreground/30 font-mono mr-2">&gt;</span>
                Building products that{" "}
                <span className="text-foreground font-semibold">scale with intelligence</span>
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-6 text-lg md:text-xl text-foreground/70 leading-relaxed mb-8">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-3">
            I build{" "}
            <span className="font-semibold text-foreground">scalable</span> and{" "}
            <span className="font-semibold text-foreground">efficient</span> web
            apps (which are also appealing :) using{" "}
            {highlightedTechs.map((tech) => {
              const Icon = tech.icon;
              return (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/10 border border-foreground/20 text-sm font-medium"
                >
                  {tech.image ? (
                    <Image src={tech.image} alt={tech.name} width={16} height={16} className="w-4 h-4 shrink-0" />
                  ) : Icon ? (
                    <Icon className="w-4 h-4 shrink-0" />
                  ) : null}
                  {tech.name}
                </span>
              );
            })}{" "}
            ...and more...
          </p>
          <p>
            With more interest towards{" "}
            <span className="font-semibold text-foreground">frontend</span> and
            it&apos;s scalability, I love to explore new tech 🧑‍🦰 and building
            components.
          </p>
        </div>

        {/* Stack */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Tech Stack :
          </h2>
          <div className="flex flex-wrap justify-center gap-5 md:gap-6 p-6 rounded-3xl border border-dashed border-foreground/20 bg-foreground/[0.02] dark:bg-white/[0.02]">
            {stack.map((tech) => {
              const Icon = tech.icon;
              return (
                <span
                  key={tech.name}
                  className="flex items-center justify-center w-9 h-9 md:w-11 md:h-11 hover:scale-110 transition-transform duration-300 drop-shadow-sm"
                  title={tech.name}
                >
                  {tech.image ? (
                    <Image src={tech.image} alt={tech.name} width={44} height={44} className="w-full h-full object-contain drop-shadow-md" />
                  ) : Icon ? (
                    <Icon className="w-full h-full text-foreground/80 hover:text-foreground" />
                  ) : null}
                </span>
              );
            })}
          </div>
        </div>

        {/* Projects section commented out
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {featuredProjects.map((project) => (
              <a
                key={project.id}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-foreground/10 bg-foreground/5 hover:bg-foreground/10 hover:border-foreground/20 overflow-hidden transition-all duration-200"
              >
                <div className="relative h-36 overflow-hidden bg-gradient-to-br from-foreground/5 to-foreground/10">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.bgColor} opacity-60`} />
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover mix-blend-overlay"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground group-hover:text-foreground/90 mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-foreground/60 line-clamp-2 mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-foreground/10 border border-foreground/20 text-xs font-medium text-foreground/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 rounded-lg font-medium transition-all duration-200"
          >
            Show all projects
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
        */}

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
                  {social.image ? (
                    <Image src={social.image} alt={social.label} width={20} height={20} className="w-5 h-5 object-contain" />
                  ) : Icon ? (
                    <Icon className="w-5 h-5" />
                  ) : null}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
