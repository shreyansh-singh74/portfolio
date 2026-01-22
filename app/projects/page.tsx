'use client';

import { 
  Github, 
  ExternalLink, 
  Code2, 
  Globe, 
  Database,
  Layers,
  Sparkles,
  ArrowRight,
  Calendar
} from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
  year: string;
  category: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration',
    longDescription: 'A comprehensive e-commerce platform built with modern technologies, featuring user authentication, product management, shopping cart, and secure payment processing.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    githubUrl: 'https://github.com/shreyansh-singh74',
    liveUrl: 'https://example.com',
    featured: true,
    year: '2024',
    category: 'Full Stack'
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Collaborative task management with real-time updates',
    longDescription: 'A real-time collaborative task management application with drag-and-drop functionality, team collaboration features, and intuitive UI.',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'TypeScript'],
    githubUrl: 'https://github.com/shreyansh-singh74',
    liveUrl: 'https://example.com',
    featured: true,
    year: '2024',
    category: 'Full Stack'
  },
  {
    id: '3',
    title: 'Portfolio Website',
    description: 'Modern portfolio website with dark mode',
    longDescription: 'A beautiful, responsive portfolio website showcasing projects and skills with smooth animations and modern design.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/shreyansh-singh74',
    liveUrl: 'https://example.com',
    featured: false,
    year: '2024',
    category: 'Frontend'
  },
  {
    id: '4',
    title: 'API Analytics Dashboard',
    description: 'Real-time analytics dashboard for API monitoring',
    longDescription: 'A comprehensive analytics dashboard for monitoring API performance, usage statistics, and real-time metrics with beautiful visualizations.',
    technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Chart.js'],
    githubUrl: 'https://github.com/shreyansh-singh74',
    featured: false,
    year: '2023',
    category: 'Full Stack'
  },
  {
    id: '5',
    title: 'Social Media App',
    description: 'Social networking platform with real-time messaging',
    longDescription: 'A feature-rich social media application with user profiles, posts, comments, likes, and real-time messaging capabilities.',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'WebSockets'],
    githubUrl: 'https://github.com/shreyansh-singh74',
    liveUrl: 'https://example.com',
    featured: true,
    year: '2024',
    category: 'Full Stack'
  },
  {
    id: '6',
    title: 'Weather App',
    description: 'Beautiful weather application with forecasts',
    longDescription: 'A modern weather application with location-based forecasts, interactive maps, and detailed weather information.',
    technologies: ['React', 'TypeScript', 'OpenWeather API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/shreyansh-singh74',
    liveUrl: 'https://example.com',
    featured: false,
    year: '2023',
    category: 'Frontend'
  },
];

const techIcons: Record<string, any> = {
  'Next.js': Globe,
  'TypeScript': Code2,
  'PostgreSQL': Database,
  'React': Layers,
  'Node.js': Code2,
  'MongoDB': Database,
  'Python': Code2,
  'FastAPI': Code2,
  'Prisma': Database,
  'Tailwind CSS': Sparkles,
  'Socket.io': Globe,
  'Stripe': Sparkles,
  'Framer Motion': Sparkles,
  'Chart.js': Sparkles,
  'WebSockets': Globe,
  'OpenWeather API': Globe,
};

export default function ProjectsPage() {
  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <div className="min-h-screen py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-foreground/5 border border-foreground/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-foreground/70" />
            <span className="text-sm font-medium text-foreground/70">My Work</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-foreground">Featured</span>
            <span className="text-foreground/50"> Projects</span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            A collection of projects I've built, showcasing my skills in full-stack development,
            UI/UX design, and modern web technologies.
          </p>
        </div>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className="mb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} featured />
              ))}
            </div>
          </div>
        )}

        {/* Other Projects Section */}
        {otherProjects.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                All Projects
              </h2>
              <div className="hidden md:flex items-center gap-2 text-sm text-foreground/60">
                <Calendar className="w-4 h-4" />
                <span>{projects.length} projects</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-foreground/5 border border-foreground/20 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground">Interested in working together?</h3>
            <p className="text-foreground/60">Let's build something amazing together!</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background hover:bg-foreground/90 rounded-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Get In Touch
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-foreground/20 bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:border-foreground/30 hover:shadow-xl ${
        featured ? 'md:col-span-1' : ''
      }`}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 via-orange-400/0 to-yellow-400/0 group-hover:from-yellow-400/5 group-hover:via-orange-400/5 group-hover:to-yellow-400/5 transition-all duration-500" />
      
      <div className="relative p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold text-foreground group-hover:text-foreground transition-colors">
                {project.title}
              </h3>
              {featured && (
                <span className="px-2 py-0.5 text-xs font-medium bg-yellow-400/20 text-yellow-600 dark:text-yellow-400 border border-yellow-400/30 rounded-full">
                  Featured
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs text-foreground/50 mb-3">
              <span className="px-2 py-1 bg-foreground/10 rounded-md">{project.category}</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {project.year}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-foreground/70 mb-4 line-clamp-2 flex-1">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 4).map((tech) => {
            const Icon = techIcons[tech] || Code2;
            return (
              <div
                key={tech}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 rounded-md text-xs font-medium transition-all duration-200"
              >
                <Icon className="w-3 h-3 text-foreground/60" />
                <span className="text-foreground/70">{tech}</span>
              </div>
            );
          })}
          {project.technologies.length > 4 && (
            <div className="inline-flex items-center px-2.5 py-1 bg-foreground/5 border border-foreground/20 rounded-md text-xs font-medium text-foreground/60">
              +{project.technologies.length - 4}
            </div>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-foreground/10">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 flex-1 justify-center group/link"
              aria-label={`View ${project.title} on GitHub`}
            >
              <Github className="w-4 h-4 text-foreground/70 group-hover/link:text-foreground transition-colors" />
              <span className="text-foreground/70 group-hover/link:text-foreground transition-colors">Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-foreground text-background hover:bg-foreground/90 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 flex-1 justify-center group/link"
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
