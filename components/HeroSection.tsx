'use client';

import Link from 'next/link';
import { 
  Code2, 
  Database, 
  Palette, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail,
  ChevronDown,
  FileText,
  Layers,
  Globe
} from 'lucide-react';

export default function HeroSection() {
  const techStack = [
    { name: 'TypeScript', icon: Code2 },
    { name: 'React', icon: Layers },
    { name: 'Next.js', icon: Globe },
    { name: 'PostgreSQL', icon: Database },
  ];

  const socialLinks = [
      { href: 'https://github.com/shreyansh-singh74', icon: Github, label: 'GitHub' },
    { href: 'https://linkedin.com/in/shreyansh-singh-74', icon: Linkedin, label: 'LinkedIn' },
    { href: 'mailto:singhshreyansh9324@gmail.com', icon: Mail, label: 'Email' },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 relative">
      <div className="max-w-4xl w-full">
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
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="text-foreground">Hi, I'm Shreyansh</span>
          <br />
          <span className="text-foreground/50">Full Stack Developer</span>
        </h1>

        {/* Description */}
        <div className="space-y-6 text-lg md:text-xl text-foreground/70 leading-relaxed mb-8">
          <p>
            I build interactive web applications using modern technologies,
            with a focus on <span className="text-foreground font-semibold inline-flex items-center gap-1">
              <Palette className="w-4 h-4" />
              UI design
            </span> and exceptional user experiences.
          </p>
        </div>

        {/* Technology Stack */}
        <div className="mb-10">
          <p className="text-sm text-foreground/60 mb-4 font-medium">Tech Stack</p>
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
            <FileText className="w-5 h-5" />
            View Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 rounded-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Mail className="w-5 h-5" />
            Get In Touch
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          <span className="text-sm text-foreground/60 font-medium">Connect:</span>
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
        <ChevronDown className="w-6 h-6 text-foreground/40" />
      </div>
    </section>
  );
}