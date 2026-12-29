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
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
