'use client';

import { useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
  bgColor: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Ascend',
    description: 'Project management reimagined. A comprehensive project management platform that combines team collaboration, AI-powered insights, and intuitive design.',
    technologies: ['Typescript', 'Next.js', 'PostgreSQL', 'Livekit', 'Clerk Auth', 'Prisma'],
    githubUrl: 'https://github.com/yourusername/ascend',
    liveUrl: 'https://ascend-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop',
    bgColor: 'from-emerald-500/20 to-green-500/20'
  },
  {
    id: '2',
    title: 'Spendly',
    description: 'Track expenses through WhatsApp messages. AI-powered receipt scanning and smart categorization make budgeting effortless.',
    technologies: ['Typescript', 'Next.js', 'Tailwind CSS', 'Twilio', 'PostgreSQL', 'Gemini API'],
    githubUrl: 'https://github.com/yourusername/spendly',
    liveUrl: 'https://spendly-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop',
    bgColor: 'from-purple-500/20 to-pink-500/20'
  },
  {
    id: '3',
    title: 'DevConnect',
    description: 'Social networking platform for developers. Connect with fellow developers, share code snippets, and collaborate on projects.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Express'],
    githubUrl: 'https://github.com/yourusername/devconnect',
    liveUrl: 'https://devconnect-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
    bgColor: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    id: '4',
    title: 'FitTrack Pro',
    description: 'Comprehensive fitness tracking application with workout plans, nutrition tracking, and progress analytics.',
    technologies: ['React Native', 'Typescript', 'Firebase', 'Redux', 'Chart.js'],
    githubUrl: 'https://github.com/yourusername/fittrack',
    liveUrl: 'https://fittrack-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop',
    bgColor: 'from-orange-500/20 to-red-500/20'
  },
  {
    id: '5',
    title: 'CodeSnippet Manager',
    description: 'Organize and share your code snippets with syntax highlighting, tags, and powerful search functionality.',
    technologies: ['Next.js', 'Typescript', 'Prisma', 'PostgreSQL', 'TailwindCSS'],
    githubUrl: 'https://github.com/yourusername/codesnippet',
    liveUrl: 'https://codesnippet-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
    bgColor: 'from-indigo-500/20 to-purple-500/20'
  },
  {
    id: '6',
    title: 'WeatherNow',
    description: 'Beautiful weather application with real-time forecasts, interactive maps, and detailed weather information.',
    technologies: ['React', 'Typescript', 'OpenWeather API', 'Tailwind CSS', 'Leaflet'],
    githubUrl: 'https://github.com/yourusername/weathernow',
    liveUrl: 'https://weathernow-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop',
    bgColor: 'from-sky-500/20 to-blue-500/20'
  },
  {
    id: '7',
    title: 'TaskFlow',
    description: 'Modern task management with Kanban boards, time tracking, and team collaboration features.',
    technologies: ['Vue.js', 'Typescript', 'Supabase', 'TailwindCSS', 'Pinia'],
    githubUrl: 'https://github.com/yourusername/taskflow',
    liveUrl: 'https://taskflow-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop',
    bgColor: 'from-teal-500/20 to-emerald-500/20'
  },
  {
    id: '8',
    title: 'ChefBook',
    description: 'Recipe sharing platform with meal planning, grocery lists, and nutritional information.',
    technologies: ['Next.js', 'React', 'MongoDB', 'Node.js', 'AWS S3'],
    githubUrl: 'https://github.com/yourusername/chefbook',
    liveUrl: 'https://chefbook-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop',
    bgColor: 'from-amber-500/20 to-orange-500/20'
  },
  {
    id: '9',
    title: 'CryptoWatch',
    description: 'Real-time cryptocurrency tracker with portfolio management, price alerts, and market analysis.',
    technologies: ['React', 'Typescript', 'CoinGecko API', 'Redux', 'Chart.js'],
    githubUrl: 'https://github.com/yourusername/cryptowatch',
    liveUrl: 'https://cryptowatch-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=600&fit=crop',
    bgColor: 'from-yellow-500/20 to-amber-500/20'
  },
  {
    id: '10',
    title: 'StudyHub',
    description: 'Collaborative learning platform with study groups, flashcards, and progress tracking.',
    technologies: ['Next.js', 'Typescript', 'Prisma', 'PostgreSQL', 'NextAuth'],
    githubUrl: 'https://github.com/yourusername/studyhub',
    liveUrl: 'https://studyhub-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    bgColor: 'from-rose-500/20 to-pink-500/20'
  },
  {
    id: '11',
    title: 'EventHub',
    description: 'Event management platform with ticketing, registration, and real-time attendee tracking.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Socket.io'],
    githubUrl: 'https://github.com/yourusername/eventhub',
    liveUrl: 'https://eventhub-demo.vercel.app',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
    bgColor: 'from-violet-500/20 to-purple-500/20'
  },
];

const ITEMS_PER_PAGE = 2;

export default function ProjectsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProjects = projects.slice(startIndex, endIndex);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
          Projects
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {currentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="p-2 rounded-full bg-background border border-foreground/20 hover:bg-foreground/5 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          
          <div className="px-4 py-2 rounded-lg bg-foreground/5 border border-foreground/20 font-medium text-foreground">
            {currentPage} / {totalPages}
          </div>
          
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="p-2 rounded-full bg-background border border-foreground/20 hover:bg-foreground/5 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative rounded-xl border border-foreground/10 bg-background overflow-hidden hover:border-foreground/20 transition-all duration-300">
      {/* Preview Image */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-foreground/5 to-foreground/10">
        <div className={`absolute inset-0 bg-gradient-to-br ${project.bgColor} opacity-60`} />
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover mix-blend-overlay"
        />
        
        {/* Live Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 bg-background/90 backdrop-blur-sm border border-foreground/20 rounded-lg text-sm font-medium hover:bg-background transition-all"
          >
            <span className="text-foreground/80">Live</span>
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 bg-background/90 backdrop-blur-sm border border-foreground/20 rounded-lg hover:bg-background transition-all"
            aria-label="View on GitHub"
          >
            <FaGithub className="w-4 h-4 text-foreground/80" />
          </a>
        </div>

        {/* Online Status Indicator */}
        <div className="absolute top-4 right-4">
          <div className="relative">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-3">
          {project.title}
        </h3>
        
        <p className="text-foreground/70 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-foreground/5 border border-foreground/10 rounded-md text-xs font-medium text-foreground/80 hover:bg-foreground/10 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
