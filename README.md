# Shreyansh Singh - Portfolio Website

A modern, full-stack portfolio website built with Next.js 16, React 19, TypeScript, and Tailwind CSS. Features a clean architecture with reusable components, real-time visitor tracking, and smooth user experience.

## ✨ Features

- **Modern UI/UX** - Clean, responsive design with dark/light mode support
- **Real-time Visitor Counter** - Redis-backed with deduplication
- **Smooth Scrolling** - Lenis.js integration for 60fps scroll
- **GitHub Integration** - Shows contribution calendar
- **Experience Showcase** - Accordion-style experience cards
- **Tech Stack Display** - 18+ technologies with icons
- **Responsive Design** - Mobile-first approach
- **Social Integration** - Links to GitHub, LinkedIn, LeetCode, Twitter
- **Performance Optimized** - Code splitting, image optimization, ISR ready

## 🏗️ Project Structure

This project uses a modern, organized structure with clear separation of concerns:

- **`app/`** - Next.js 16 App Router pages and layouts
- **`components/`** - Reusable React components organized by type:
  - `ui/` - Design system components (Button, Card, Badge, Container)
  - `features/` - Page-specific feature components
  - `common/` - Shared layout components (Navbar, Footer)
  - `theme/` - Theme providers and utilities
- **`lib/`** - Data, utilities, and helpers:
  - `data/` - Static experience and project data
  - `utils/` - Helper functions
- **`types/`** - Centralized TypeScript type definitions
- **`constants/`** - App-wide constants and configuration

📖 **For detailed structure documentation, see [STRUCTURE.md](./STRUCTURE.md)**

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (Current version needs update)
- pnpm 8+ or npm/yarn

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

## 🛠️ Tech Stack

**Frontend:**
- Next.js 16 with App Router
- React 19.2.1
- TypeScript 5
- Tailwind CSS 4
- next-themes for dark mode

**Backend/Services:**
- Redis for visitor tracking
- Next.js API Routes

**Development:**
- ESLint for code quality
- PostCSS for CSS processing

## 📦 Key Dependencies

```json
{
  "dependencies": {
    "next": "16.0.10",
    "react": "19.2.1",
    "react-dom": "19.2.1",
    "typescript": "5",
    "tailwindcss": "4",
    "next-themes": "0.4.6",
    "lenis": "1.3.18-dev.1",
    "lucide-react": "0.562.0",
    "react-icons": "5.5.0",
    "react-github-calendar": "5.0.4",
    "redis": "5.10.0"
  }
}
```

## 💻 Development

### Creating New Components

**UI Component:**
```tsx
// components/ui/MyButton.tsx
import { cn } from "@/lib/utils";
export const MyButton = React.forwardRef((props, ref) => (
  <button ref={ref} className={cn("px-4 py-2", props.className)} {...props} />
));
```

**Feature Component:**
```tsx
// components/features/MyFeature.tsx
import { Container } from "@/components/ui";
export function MyFeature() {
  return (
    <section>
      <Container>
        {/* Your content */}
      </Container>
    </section>
  );
}
```

### Using Components

```tsx
import { Button, Container } from "@/components/ui";
import { HeroSection } from "@/components/features";
import { NAV_LINKS } from "@/constants";
import type { ExperienceItem } from "@/types";
```

## 🎨 Styling

- **Tailwind CSS** - Utility-first CSS framework
- **CSS Variables** - Theme colors (light/dark)
- **Component Props** - Variant control for components
- Theme switching via `next-themes`

## 📱 Responsive Breakpoints

```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## 🔄 Real-time Features

### Visitor Counter
- Redis-backed for persistence
- 24-hour deduplication via HTTP-only cookies
- Updates in real-time
- Secure cookie flags in production

## 🚀 Performance

- Image optimization with Next.js Image
- Automatic code splitting
- CSS purging with Tailwind
- 60fps smooth scrolling
- Browser and Redis caching

## 📊 API Routes

### `/api/visitors` - GET/POST
- **GET** - Retrieve current visitor count
- **POST** - Increment visitor count

## 🌙 Dark Mode

Automatic detection with manual override:
- System preference detection
- Persistent user preference
- Theme toggle component
- Smooth transitions

## 🔐 Security

- HTTP-only cookies for sensitive data
- Secure cookie flags in production
- SameSite cookie policy
- Environment variables for secrets
- TypeScript for type safety

## 📈 Future Enhancements

- [ ] Blog section with MDX
- [ ] Project showcase with filters
- [ ] Contact form with email integration
- [ ] Testimonials section
- [ ] Newsletter subscription
- [ ] Advanced analytics
- [ ] Component library (Storybook)
- [ ] E2E testing (Playwright)
- [ ] Performance monitoring

## 📄 Pages

- **Home** (`/`) - Hero, latest experience, GitHub activity
- **Experience** (`/experience`) - Full experience history
- **Projects** (`/projects`) - Project showcase (expandable)
- **Contact** (`/contact`) - Social media links
- **API** (`/api/visitors`) - Visitor counter API

## 🎯 Best Practices

- ✅ TypeScript strict mode
- ✅ Component composition
- ✅ Reusable UI library
- ✅ Clear separation of concerns
- ✅ Centralized constants and types
- ✅ Barrel exports for clean imports
- ✅ Responsive mobile-first design
- ✅ Accessibility considerations
- ✅ Performance optimized

## 📝 Configuration

### Environment Variables

Create `.env` file:
```
REDIS_URL=your-redis-connection-string
```

### Next.js Config

Configured in `next.config.ts` with:
- Image optimization
- Font optimization
- Build optimization

## 🤝 Contributing

Feel free to fork and submit pull requests!

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Shreyansh Singh**
- GitHub: [@shreyansh-singh74](https://github.com/shreyansh-singh74)
- LinkedIn: [shreyansh-singh-74](https://linkedin.com/in/shreyansh-singh-74)
- LeetCode: [sriyanshdon2005](https://leetcode.com/u/sriyanshdon2005/)
- X (Twitter): [@ShreyanshWorks](https://x.com/ShreyanshWorks)

---

**Last Updated:** April 2026  
**Version:** 2.0.0 (Restructured)
