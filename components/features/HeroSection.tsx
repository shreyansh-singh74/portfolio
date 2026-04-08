"use client";

import Image from "next/image";
import { MdVerified } from "react-icons/md";
import { FiSettings } from "react-icons/fi";
import { Badge, Container } from "@/components/ui";
import { HIGHLIGHTED_TECHS, TECH_STACK } from "@/constants";
import Img_Shreyansh_Light from "../../public/light.svg";
import Img_Shreyansh_Dark from "../../public/dark.svg";

export function HeroSection() {
  return (
    <section className="flex items-center justify-center relative py-10">
      <Container>
        {/* ── Hero Profile Card ── */}
        <div className="mb-8 w-full overflow-hidden border border-dashed border-foreground/20 bg-foreground/5 dark:bg-white/5">
          <div className="flex flex-col md:flex-row items-center md:items-center gap-4 md:gap-6">
            {/* Left — Avatar column */}
            <div className="flex items-center justify-center p-3 md:p-3 md:pr-0 shrink-0">
              <div className="relative">
                <div className="w-24 h-24 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-2 border-foreground/20 shadow-xl">
                  <Image
                    src={Img_Shreyansh_Light}
                    alt="Shreyansh Singh"
                    width={120}
                    height={120}
                    className="w-full h-full rounded-full object-cover dark:hidden"
                  />
                  <Image
                    src={Img_Shreyansh_Dark}
                    alt="Shreyansh Singh"
                    width={120}
                    height={120}
                    className="hidden w-full h-full rounded-full object-cover dark:block opacity-70"
                  />
                </div>
              </div>
            </div>

            {/* Vertical separator */}
            <div className="hidden md:block w-px bg-foreground/10 mx-6 my-4 self-stretch" />

            {/* Right — Info column */}
            <div className="flex flex-col justify-center flex-1 py-4 pr-0 md:pr-6 mt-2 md:mt-0">
              {/* Top: name + badges */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                    Shreyansh Singh
                  </span>
                  <MdVerified
                    className="w-5 h-5 text-blue-500 shrink-0"
                    title="Verified"
                  />
                </div>
                <button
                  className="p-1.5 rounded-lg text-foreground/30 hover:text-foreground/70 hover:bg-foreground/10 transition-all"
                  aria-label="Settings"
                >
                  <FiSettings className="w-4 h-4" />
                </button>
              </div>

              {/* Role tags */}
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-sm font-medium text-foreground/60">
                  Full Stack Dev
                </span>
                <span className="text-foreground/20">|</span>
                <span className="text-sm font-medium text-foreground/60">
                  AI
                </span>
              </div>

              {/* Horizontal divider */}
              <div className="border-t border-foreground/10 my-4" />

              {/* Tagline */}
              <p className="text-sm md:text-base text-foreground/50 leading-relaxed">
                <span className="text-foreground/30 font-mono mr-2">&gt;</span>
                Building products that{" "}
                <span className="text-foreground font-semibold">
                  scale with intelligence
                </span>
              </p>

              {/* Available for opportunities */}
              <div className="mt-3 inline-flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs text-foreground/50">
                  Available for opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-6 text-lg md:text-xl text-foreground/70 leading-relaxed mb-8">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-3">
            I build{" "}
            <span className="font-semibold text-foreground">scalable</span> and{" "}
            <span className="font-semibold text-foreground">efficient</span> web
            apps (which are also appealing :) using{" "}
            {HIGHLIGHTED_TECHS.map((tech) => (
              <Badge key={tech.name} size="sm">
                {tech.image && (
                  <Image
                    src={tech.image}
                    alt={tech.name}
                    width={16}
                    height={16}
                    className="w-4 h-4 shrink-0 mr-1"
                  />
                )}
                {tech.name}
              </Badge>
            ))}{" "}
            ...and more...
          </p>
          <p>
            With more interest towards{" "}
            <span className="font-semibold text-foreground">frontend</span> and
            it&apos;s scalability, I love to explore new tech 🧑‍🦰 and building
            components.
          </p>
        </div>

        {/* Stack */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Tech Stack:
          </h2>
          <div className="flex flex-wrap justify-center gap-5 md:gap-6 p-6 border border-dashed border-foreground/20 bg-foreground/5 dark:bg-white/5">
            {TECH_STACK.map((tech) => (
              <span
                key={tech.name}
                className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 hover:scale-110 transition-transform duration-300 drop-shadow-sm"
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
