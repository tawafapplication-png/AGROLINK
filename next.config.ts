import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Pages prefetched on hover stay reusable for 30s (default 5 min), so admin data is never far behind.
    staleTimes: { static: 30 },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
  },
};

export default nextConfig;
