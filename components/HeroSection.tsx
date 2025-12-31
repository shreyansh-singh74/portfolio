export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl w-full">
        {/* Profile Picture */}
        <div className="mb-8">
          <div className="relative w-20 h-20 md:w-24 md:h-24">
            <div className="absolute inset-0 rounded-full border-4 border-yellow-400"></div>
            <div className="w-full h-full rounded-full bg-foreground/10 flex items-center justify-center overflow-hidden">
              {/* Placeholder for profile image - replace with your actual image */}
              <div className="text-4xl">👤</div>
            </div>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          <span className="text-foreground">Hi, I'm Shreyansh</span>
          <span className="text-foreground/50"> — A Full Stack web developer.</span>
        </h1>

        {/* Description with Tech Badges */}
        <div className="space-y-4 text-lg md:text-xl text-foreground/70 leading-relaxed">
          <p className="flex flex-wrap items-center gap-2">
            <span>I build interactive web apps using</span>
            
            {/* Technology Badges */}
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-foreground/5 border border-foreground/20 rounded-md text-sm font-medium">
              <span>TS</span>
              <span>TypeScript</span>
            </span>
            
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-foreground/5 border border-foreground/20 rounded-md text-sm font-medium">
              <span>⚛️</span>
              <span>React</span>
            </span>
            
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-foreground/5 border border-foreground/20 rounded-md text-sm font-medium">
              <span>N</span>
              <span>Next.js</span>
            </span>
            
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-foreground/5 border border-foreground/20 rounded-md text-sm font-medium">
              <span>🍞</span>
              <span>Bun</span>
            </span>
          </p>

          <p className="flex flex-wrap items-center gap-2">
            <span className="text-2xl">🦊</span>
            <span>and</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-foreground/5 border border-foreground/20 rounded-md text-sm font-medium">
              <span>🐘</span>
              <span>PostgreSQL</span>
            </span>
            <span>. With a focus on</span>
            <span className="text-foreground font-semibold">UI design</span>
            <span>. Enthusiastic about</span>
            <span className="text-foreground font-semibold">Three.js</span>
            <span>, driven by a keen eye for design.</span>
          </p>
        </div>
      </div>
    </section>
  );
}