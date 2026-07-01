"use client";

import Image from "next/image";
import { MdVerified } from "react-icons/md";
import { Container } from "@/components/ui";
import { TECH_STACK } from "@/constants";
import Img_Shreyansh_Light from "../../public/light.svg";
import Img_Shreyansh_Dark from "../../public/dark.svg";

export function HeroSection() {
  return (
    <section className="flex items-center justify-center relative py-10">
      <Container>
        {/* ── Profile Card ── */}
        <div className="mb-8 w-full overflow-hidden border border-foreground/10 bg-foreground/5 dark:bg-white/5">
          <div className="flex flex-col md:flex-row items-stretch">
            {/* Avatar */}
            <div className="flex items-center justify-center p-6 md:p-8 shrink-0">
              <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border border-foreground/10 shadow-xl">
                <Image
                  src={Img_Shreyansh_Light}
                  alt="Shreyansh Singh"
                  width={128}
                  height={128}
                  priority
                  className="w-full h-full rounded-full object-cover dark:hidden"
                />
                <Image
                  src={Img_Shreyansh_Dark}
                  alt="Shreyansh Singh"
                  width={128}
                  height={128}
                  className="hidden w-full h-full rounded-full object-cover dark:block opacity-70"
                />
              </div>
            </div>

            {/* Separators */}
            <div className="md:hidden h-px bg-foreground/10 mx-6" />
            <div className="hidden md:block w-px bg-foreground/10 my-6 shrink-0" />

            {/* Info */}
            <div className="flex flex-col justify-center flex-1 p-6 md:p-8">
              {/* Name */}
              <div className="flex items-center gap-2">
                <span className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                  Shreyansh Singh
                </span>
                <MdVerified
                  className="w-5 h-5 text-blue-500 shrink-0"
                  title="Verified"
                />
              </div>

              {/* Role */}
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-sm font-medium text-foreground/60">
                  Software Engineer
                </span>
                <span className="text-foreground/20">|</span>
                <span className="text-sm font-medium text-foreground/60">
                  Systems &amp; AI
                </span>
              </div>

              <div className="border-t border-foreground/10 my-4" />

              {/* Tagline */}
              <p className="text-sm md:text-base text-foreground/60 leading-relaxed">
                <span className="text-foreground/40 font-mono mr-2">&gt;</span>
                I build things that are{" "}
                <span className="text-foreground font-semibold">
                  fast, correct, and interesting.
                </span>
              </p>

              {/* Availability */}
              <div className="mt-3 inline-flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs text-foreground/60">
                  Available for opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bio ── */}
        <div className="mb-10 space-y-4">
          <p className="text-base md:text-lg text-foreground/75 leading-relaxed">
            I&apos;m Shreyansh, a software engineer who builds{" "}
            <span className="text-foreground font-medium">backend systems</span> and{" "}
            <span className="text-foreground font-medium">AI-powered products</span>.
            I pick a problem, figure out the right architecture, and ship it in{" "}
            <span className="font-mono text-foreground/80">C++</span>,{" "}
            <span className="font-mono text-foreground/80">Python</span>, or{" "}
            <span className="font-mono text-foreground/80">TypeScript</span> —
            whatever the job needs.
          </p>
          <p className="text-base md:text-lg text-foreground/60 leading-relaxed">
            I care about systems that are fast for real reasons, not just because
            the benchmark looked good.
          </p>
        </div>

        {/* ── Tech Stack ── */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground mb-8">
            Tech Stack
          </h2>
          <div className="flex flex-wrap justify-center gap-5 md:gap-6 p-6 border border-foreground/10 bg-foreground/5 dark:bg-white/5">
            {TECH_STACK.map((tech) => (
              <span
                key={tech.name}
                className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 hover:scale-110 transition-transform duration-300"
                title={tech.name}
              >
                {tech.image && (
                  <Image
                    src={tech.image}
                    alt={tech.name}
                    width={44}
                    height={44}
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                )}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
