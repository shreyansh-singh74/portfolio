"use client";

import Image from "next/image";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { PageHeader } from "@/components/common";
import { Container } from "@/components/ui";
import { SOCIAL_LINKS } from "@/constants";

export default function ContactPage() {
  return (
    <div className="min-h-screen pb-20">
      <Container size="lg">
        <div className="pt-16 md:pt-24">
          <PageHeader eyebrow="03 — Contact" title="Get in touch" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-between p-6 rounded-xl border border-foreground/10 bg-background transition-colors hover:bg-foreground/5"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-foreground/5">
                    {link.image ? (
                      <Image
                        src={link.image}
                        alt={link.name}
                        width={16}
                        height={16}
                        className="w-4 h-4 object-contain"
                      />
                    ) : Icon ? (
                      <Icon className="w-4 h-4 text-foreground" aria-hidden />
                    ) : null}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{link.name}</h3>
                    <p className="text-sm text-foreground/60">{link.username}</p>
                  </div>
                </div>
                <svg
                  className="w-5 h-5 text-foreground/40 group-hover:text-foreground group-hover:translate-x-1 transition-all duration-300"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
