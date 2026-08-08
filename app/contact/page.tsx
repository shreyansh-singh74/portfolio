import { Container } from "@/components/ui";

interface SocialLink {
  name: string;
  username: string;
  url: string;
  marker: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    username: "shreyansh-singh74",
    url: "https://github.com/shreyansh-singh74",
    marker: "⌘",
  },
  {
    name: "LeetCode",
    username: "sriyanshdon2005",
    url: "https://leetcode.com/u/sriyanshdon2005/",
    marker: "◒",
  },
  {
    name: "LinkedIn",
    username: "shreyansh-singh-74",
    url: "https://linkedin.com/in/shreyansh-singh-74",
    marker: "§",
  },
  {
    name: "X (Formerly Twitter)",
    username: "@ShreyanshWorks",
    url: "https://x.com/ShreyanshWorks",
    marker: "✎",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen pb-20">
      <Container>
        <div className="mb-14 border-b border-border pb-10 pt-14 sm:mb-20 sm:pt-20">
          <p className="font-ui mb-4 text-sm text-accent-secondary">
            let&apos;s build something.
          </p>
          <h1 className="text-[clamp(3rem,12vw,6.75rem)] leading-[0.95] text-foreground">
            Contact
          </h1>
        </div>

        <div className="border-b border-border">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-5 border-t border-border py-5 transition-colors hover:text-accent-primary"
            >
              <div className="flex items-center gap-4">
                <span className="font-ui text-sm text-accent-secondary" aria-hidden>
                  {link.marker}
                </span>
                <div>
                  <h3 className="text-[clamp(1.1rem,1rem+0.45vw,1.35rem)] text-foreground group-hover:text-accent-primary">
                    {link.name}
                  </h3>
                  <p className="font-ui text-sm text-muted">{link.username}</p>
                </div>
              </div>
              <span className="font-ui text-sm text-muted group-hover:text-accent-primary">
                Open →
              </span>
            </a>
          ))}
        </div>
      </Container>
    </div>
  );
}
