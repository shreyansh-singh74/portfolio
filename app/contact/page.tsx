import Image from "next/image";
import { Container } from "@/components/ui";
import { SOCIAL_LINKS } from "@/constants";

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
                <span className="w-10 h-10 shrink-0" aria-hidden>
                  {link.marker && (
                    <Image
                      src={link.marker}
                      alt=""
                      width={40}
                      height={40}
                      className="h-full w-full object-contain"
                    />
                  )}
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
