import type { Metadata } from "next";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Shreyansh Singh — backend and software engineering: REST APIs, MySQL optimization, Redis caching, and AI-powered products in C++, Python, and TypeScript.",
};

// Inline PDF rendering is unreliable on mobile browsers — iOS Safari in
// particular renders an empty frame rather than the document. The viewer is
// therefore desktop-only, with a download card standing in below `sm`.
export default function ResumePage() {
  return (
    <div className="min-h-screen pb-20">
      <Container>
        <div className="mb-10 border-b border-border pb-10 pt-14 sm:mb-14 sm:pt-20">
          <p className="font-ui mb-4 text-sm text-accent-secondary">
            the one-pager.
          </p>
          <h1 className="text-[clamp(3rem,12vw,6.75rem)] leading-[0.95] text-foreground">
            Resume
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="/resume.pdf"
              download="Shreyansh_Singh_Resume.pdf"
              className="font-ui border-b border-accent-primary text-sm font-medium text-accent-primary transition-colors hover:border-accent-secondary hover:text-accent-secondary"
            >
              Download PDF
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui border-b border-transparent text-sm text-muted transition-colors hover:border-accent-secondary hover:text-accent-secondary"
            >
              Open in new tab
            </a>
          </div>
        </div>

        {/*
          #view=Fit scales the whole page to the frame so the viewer has nothing
          left to scroll (FitH fits width only, which made the page taller than
          the frame). The 210/318 ratio is A4 plus roughly 50px of headroom for
          the viewer's own toolbar, so the fitted page still fills the width.
        */}
        <iframe
          src="/resume.pdf#view=Fit&navpanes=0&toolbar=0"
          title="Shreyansh Singh — Resume (PDF)"
          className="hidden w-full border border-border bg-tag sm:block sm:aspect-[210/318]"
        />

        {/* Mobile: the viewer above is hidden, so offer the file directly. */}
        <div className="border border-border bg-tag p-8 text-center sm:hidden">
          <p className="text-sm text-muted">
            PDFs don&apos;t preview reliably on mobile browsers.
          </p>
          <a
            href="/resume.pdf"
            download="Shreyansh_Singh_Resume.pdf"
            className="font-ui mt-4 inline-block border-b border-accent-primary text-sm font-medium text-accent-primary"
          >
            Download the PDF
          </a>
        </div>
      </Container>
    </div>
  );
}
