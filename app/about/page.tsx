export default function About() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 py-16">
      <div className="max-w-4xl w-full">
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
          <span className="text-foreground">About Me</span>
        </h1>

        {/* Content */}
        <div className="space-y-6 text-lg md:text-xl text-foreground/70 leading-relaxed">
          <p>
            I'm a full stack web developer passionate about building modern, interactive web applications.
          </p>
          
          <p>
            I enjoy working with cutting-edge technologies and creating seamless user experiences.
          </p>
        </div>
      </div>
    </section>
  );
}






