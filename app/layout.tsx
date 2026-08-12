import type { Metadata } from "next";
import { Fraunces, Lora, Inter, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { LenisProvider } from "@/components/theme/LenisProvider";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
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

const SITE_URL = "https://shreyansh.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shreyansh Singh",
    template: "%s — Shreyansh Singh",
  },
  description:
    "Software engineer building fast, correct backend systems and AI-powered products in C++, Python, and TypeScript — from high-throughput booking APIs to real-time AI voice coaching.",
  openGraph: {
    title: "Shreyansh Singh",
    description:
      "Software engineer building fast, correct backend systems and AI-powered products in C++, Python, and TypeScript.",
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
        className={`${fraunces.variable} ${lora.variable} ${inter.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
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
