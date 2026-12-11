import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cdn.zochil.shop" },
      { protocol: "https", hostname: "*.zochil.shop" },
      { protocol: "https", hostname: "ggibaby.zochil.shop" },
    ],
  },
};

export default nextConfig;
