import Image from "next/image";
import { Container } from "@/components/ui";
import { CopyMailButton } from "@/components/common/CopyMailButton";
import { TECH_STACK } from "@/constants";
import Img_Shreyansh_Light from "../../public/light.png";
import Img_Shreyansh_Dark from "../../public/dark.png";

export function HeroSection() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="border-b border-border pb-10">
          <div className="mb-8 flex items-center gap-5">
            <div className="h-20 w-20 shrink-0 overflow-hidden border border-border bg-tag sm:h-24 sm:w-24">
              <Image
                src={Img_Shreyansh_Light}
                alt="Shreyansh Singh"
                width={128}
                height={128}
                priority
                className="h-full w-full object-cover dark:hidden"
              />
              <Image
                src={Img_Shreyansh_Dark}
                alt="Shreyansh Singh"
                width={128}
                height={128}
                priority
                className="hidden h-full w-full object-cover dark:block"
              />
            </div>

            <div>
              <p className="font-ui text-sm text-muted">
                ● Available for opportunities
              </p>
              <p className="font-ui mt-1 text-sm text-muted">
                Software Engineer · Systems &amp; AI
              </p>
            </div>
          </div>

          <h1 className="text-7xl leading-[0.95] text-foreground">
            Shreyansh Singh
          </h1>

          <div className="mt-8 space-y-5">
            <p className="text-[clamp(1.08rem,1rem+0.45vw,1.35rem)] leading-[1.7] text-foreground">
              I&apos;m Shreyansh, a software engineer who builds{" "}
              <span className="font-semibold text-accent-primary">
                backend systems
              </span>{" "}
              and{" "}
              <span className="font-semibold text-accent-primary">
                AI-powered products
              </span>
              . I pick a problem, figure out the right architecture, and ship it
              in <span className="font-ui text-accent-secondary">C++</span>,{" "}
              <span className="font-ui text-accent-secondary">Python</span>, or{" "}
              <span className="font-ui text-accent-secondary">TypeScript</span>{" "}
              — whatever the job needs.
            </p>
            <p className="text-[clamp(1rem,0.96rem+0.25vw,1.15rem)] leading-[1.7] text-muted">
              I care about systems that are fast for real reasons, not just
              because the benchmark looked good.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="https://drive.google.com/drive/folders/1yFZ9HrCyAJSoN32gE1jtCAZ539wgYGRR?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui border-b border-accent-primary text-sm font-medium text-accent-primary transition-colors hover:border-accent-secondary hover:text-accent-secondary"
            >
              Resume / CV
            </a>
            <CopyMailButton email="shreyansh.workid@gmail.com" />
          </div>
        </div>

        <div className="border-b border-border py-10">
          <h2 className="mb-6 text-[clamp(1.75rem,1.35rem+2vw,3rem)] text-foreground">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-3">
            {TECH_STACK.map((tech) => (
              <span
                key={tech.name}
                className="font-ui inline-flex items-center gap-2 rounded-full bg-tag px-3 py-1 text-xs text-muted"
                title={tech.name}
              >
                {tech.image && (
                  <Image
                    src={tech.image}
                    alt={tech.name}
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 object-contain"
                  />
                )}
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
