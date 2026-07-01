import Image from "next/image";
import { FaLinkeश्रेयांश
Experience
Projects
Contact
LOADING
...
din, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { Container } from "@/components/ui";
import { dancing } from "@/fonts";
import { cn } from "@/lib/utils";

interface SocialLink {
  name: string;
  username: string;
  url: string;
  bgColor: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    username: "shreyansh-singh74",
    image: "/tools/github.svg",
    url: "https://github.com/shreyansh-singh74",
    bgColor: "hover:bg-gray-800/10 dark:hover:bg-gray-200/10",
  },
  {
    name: "LeetCode",
    username: "sriyanshdon2005",
    icon: SiLeetcode,
    url: "https://leetcode.com/u/sriyanshdon2005/",
    bgColor: "hover:bg-orange-500/10",
  },
  {
    name: "LinkedIn",
    username: "shreyansh-singh-74",
    icon: FaLinkedin,
    url: "https://linkedin.com/in/shreyansh-singh-74",
    bgColor: "hover:bg-blue-500/10",
  },
  {
    name: "X (Formerly Twitter)",
    username: "@ShreyanshWorks",
    icon: FaXTwitter,
    url: "https://x.com/ShreyanshWorks",
    bgColor: "hover:bg-gray-800/10 dark:hover:bg-gray-200/10",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen pb-20">
      <Container size="lg">

        {/* ── Page Header ── */}
        <div className="text-center pt-16 md:pt-24 mb-16 md:mb-24">
          <p
            className={cn(
              dancing.className,
              "text-orange-400 text-2xl md:text-3xl mb-5 tracking-wide"
            )}
          >
            let&apos;s build something.
          </p>
          <h1 className="leading-[0.9] text-[clamp(2rem,7vw,5.5rem)] font-black tracking-tight text-foreground uppercase whitespace-nowrap">
            GET IN{" "}
            <span className="font-serif italic font-light text-foreground/25 normal-case">
              Touch
            </span>
          </h1>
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
                className={`group relative flex items-center justify-between p-6 rounded-xl border border-foreground/10 bg-background transition-all duration-300 ${link.bgColor}`}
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
                      <Icon className="w-4 h-4 text-foreground" />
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
