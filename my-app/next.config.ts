import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "upload.wikimedia.org" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/health", destination: "/sante", permanent: true },
      { source: "/space", destination: "/espace", permanent: true },
      { source: "/numeric", destination: "/numerique", permanent: true },
      { source: "/environment", destination: "/environnement", permanent: true },
      { source: "/accueil", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
