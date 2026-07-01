import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins, Dancing_Script } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { LenisProvider } from "@/components/theme/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Poppins is only needed for the Devanagari nav logo (Geist has no Devanagari).
// Two weights only — down from nine.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "devanagari"],
  weight: ["600", "700"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const SITE_URL = "https://shreyansh.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shreyansh Singh",
    template: "%s — Shreyansh Singh",
  },
  description:
    "Software engineer building fast, correct backend systems and AI-powered products in C++, Python, and TypeScript.",
  openGraph: {
    title: "Shreyansh Singh",
    description:
      "Software engineer building fast, correct backend systems and AI-powered products.",
    url: SITE_URL,
    siteName: "Shreyansh Singh",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${dancingScript.variable} antialiased`}
      >
        <LenisProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange={false}
          >
            <Navbar />
            <main className="pt-16">{children}</main>
            <Footer />
          </ThemeProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
