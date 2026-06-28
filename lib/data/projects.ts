export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
  bgColor: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "TalkFlow",
    description:
      "A real-time team communication platform featuring messaging, voice/video calling, workspace collaboration, and modern authentication.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "LiveKit",
      "Clerk",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/shreyansh-singh74/TalkFlow",
    liveUrl: "",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop",
    bgColor: "from-blue-500/20 to-cyan-500/20",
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
    title: "PocketVault",
    description:
      "A local-first web client for browsing Obsidian vaults directly from GitHub with offline support, fast search, and wiki-link navigation.",
    technologies: [
      "Next.js",
      "TypeScript",
      "IndexedDB",
      "GitHub API",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/shreyansh-singh74/PocketVault",
    liveUrl: "",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=800&fit=crop",
    bgColor: "from-slate-500/20 to-indigo-500/20",
  },
  {
    id: "4",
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
    id: "5",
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
    id: "6",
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
    id: "7",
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

export const featuredProjects = projects.slice(0, 3);
