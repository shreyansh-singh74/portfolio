import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "TalkFlow",
    description:
      "An AI pronunciation and speaking coach with a real-time voice pipeline: audio streams over WebSockets from Next.js 15 to a FastAPI backend with sub-second round-trip latency, phoneme-level scoring via Wav2Vec2 ASR aligned with CMUDict, conversational tutoring through OpenRouter LLMs, and spoken feedback via Google Cloud TTS. Better Auth handles GitHub and Google OAuth over Drizzle ORM and PostgreSQL (Neon); deployed on AWS.",
    technologies: [
      "Next.js 15",
      "TypeScript",
      "FastAPI",
      "Python",
      "WebSockets",
      "Wav2Vec2",
      "OpenRouter LLM",
      "Google TTS",
      "PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "TanStack Query",
      "AWS",
    ],
    githubUrl: "https://github.com/shreyansh-singh74/TalkFlow",
    liveUrl: "https://talk-flow-black.vercel.app",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop",
    bgColor: "from-blue-500/20 to-cyan-500/20",
    featured: true,
  },
  {
    id: "2",
    title: "BookmarkAI",
    description:
      "An AI-powered bookmark manager that organizes, stores, and searches bookmarks with a modern full-stack architecture.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Vite",
    ],
    githubUrl: "https://github.com/shreyansh-singh74/BookmarkAi",
    liveUrl: "",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop",
    bgColor: "from-violet-500/20 to-fuchsia-500/20",
  },
  {
    id: "3",
    title: "Obsin",
    description:
      "An offline-first web client for Obsidian vaults stored on GitHub. A local-first sync engine on IndexedDB (Dexie) SHA-diffs against the Git Trees API to fetch only changed blobs, a Cloudflare Worker runs the GitHub OAuth flow so the client secret never touches the device, and react-markdown renders full markdown (wiki-links, callouts, backlinks, frontmatter) with FlexSearch searching the entire vault client-side — zero backend calls after first sync.",
    technologies: [
      "Next.js",
      "TypeScript",
      "IndexedDB (Dexie)",
      "GitHub API",
      "Cloudflare Workers",
      "FlexSearch",
      "react-markdown",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/shreyansh-singh74/Obsin",
    liveUrl: "https://obsin.vercel.app",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=800&fit=crop",
    bgColor: "from-slate-500/20 to-indigo-500/20",
    featured: true,
  },
  {
    id: "4",
    title: "FastCRUD",
    description:
      "Open-source contribution to the FastCRUD FastAPI package: implemented cursor-based pagination validation that enforces column type constraints before query execution, preventing runtime database errors. Added type-aware validation for Integer (INT16/32/64), datetime, and UUID cursor types using SQLAlchemy metadata — database-agnostic and merged into main.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "Open Source"],
    githubUrl: "https://github.com/benavlabs/fastcrud",
    link: {
      label: "PR #309",
      url: "https://github.com/benavlabs/fastcrud/pull/309",
    },
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=800&fit=crop",
    bgColor: "from-emerald-500/20 to-teal-500/20",
    featured: true,
  },
  {
    id: "5",
    title: "VeriHub",
    description:
      "A document verification platform built to securely validate and manage digital records with an intuitive user experience.",
    technologies: ["JavaScript", "Node.js", "Express", "MongoDB", "React"],
    githubUrl: "https://github.com/shreyansh-singh74/VeriHub",
    liveUrl: "",
    image:
      "https://images.unsplash.com/photo-1568667256549-094345857637?w=1200&h=800&fit=crop",
    bgColor: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: "6",
    title: "RAG Chat App",
    description:
      "An AI chatbot that answers questions from uploaded documents using Retrieval-Augmented Generation (RAG) with semantic search.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "Vector DB",
      "LLMs",
    ],
    githubUrl: "https://github.com/shreyansh-singh74/Rag-Chat-App",
    liveUrl: "",
    image:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&h=800&fit=crop",
    bgColor: "from-orange-500/20 to-red-500/20",
  },
  {
    id: "7",
    title: "AlgoSensei",
    description:
      "An AI-powered coding assistant that evaluates programming solutions and provides personalized feedback for improvement.",
    technologies: ["Next.js", "TypeScript", "OpenAI API", "Tailwind CSS"],
    githubUrl: "https://github.com/shreyansh-singh74/AlgoSensei",
    liveUrl: "",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&h=800&fit=crop",
    bgColor: "from-yellow-500/20 to-orange-500/20",
  },
  {
    id: "8",
    title: "VectorDB",
    description:
      "An educational deep-dive into vector databases, exploring semantic search, embeddings, and similarity search algorithms from scratch.",
    technologies: [
      "Python",
      "Vector Database",
      "Embeddings",
      "Machine Learning",
    ],
    githubUrl: "https://github.com/shreyansh-singh74/VectorDB",
    liveUrl: "",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop",
    bgColor: "from-purple-500/20 to-pink-500/20",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
