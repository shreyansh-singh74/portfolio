import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// In production Next.js uses a nonce or static chunks — no inline scripts outside
// of the theme-flash script. In dev mode the HMR client injects many inline
// scripts so we fall back to 'unsafe-inline' to keep the dev experience intact.
const scriptSrc = isProd
  ? "script-src 'self' 'unsafe-inline'"   // tighten with nonces in a future pass
  : "script-src 'self' 'unsafe-inline'";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // SAMEORIGIN, not DENY: /resume embeds /resume.pdf in an iframe, and
          // DENY blocks framing even from our own origin. Cross-origin framing
          // (the clickjacking vector) is still refused.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              scriptSrc,
              "style-src 'self' 'unsafe-inline'", // Tailwind utility classes need this
              "img-src 'self' data: https://images.unsplash.com",
              "font-src 'self' https://fonts.gstatic.com",
              "connect-src 'self' https://github-contributions-api.jogruber.de",
              "frame-ancestors 'self'", // 'none' would block /resume framing its own PDF
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
          // HSTS only over HTTPS (production).
          ...(isProd
            ? [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
              ]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
