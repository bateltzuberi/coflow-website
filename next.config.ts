import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // coflow.social/2027 is the studio's questionnaire (owner, 2026-12-22):
  // the short address people type or share lands on it, in their language.
  async redirects() {
    const studio = "https://studio.coflow.social/2027";
    return [
      { source: "/2027", destination: `${studio}?lang=he`, permanent: false },
      { source: "/he/2027", destination: `${studio}?lang=he`, permanent: false },
      { source: "/en/2027", destination: `${studio}?lang=en`, permanent: false },
    ];
  },
  async rewrites() {
    return [{ source: "/en/llms.txt", destination: "/llms.txt" }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Only this site and Coflow's own admin and Studio may draw a page
          // here inside a frame (the admin shows each marketing page as a card).
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://admin.coflow.social https://studio.coflow.social" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
