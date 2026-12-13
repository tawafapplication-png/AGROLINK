import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Pages prefetched on hover stay reusable for 30s (default 5 min), so admin data is never far behind.
    staleTimes: { static: 30 },
    // Admin uploads go through a Server Action (default limit 1 MB). Vercel caps request bodies at 4.5 MB.
    serverActions: { bodySizeLimit: "4.5mb" },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
  },
};

export default nextConfig;
