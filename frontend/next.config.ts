import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Image optimization
  images: {
    domains: ["localhost", "127.0.0.1", "webcv-prod-856415.biela.dev", "images.unsplash.com", "images.pexels.com"],
    unoptimized: true,
  },

  // Fix cross-origin warning
  experimental: {
    allowedDevOrigins: ["webcv-prod-856415.biela.dev"],
  },

  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // API rewrites
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:3001/api/:path*",
      },
    ];
  },

  // Reduce compilation time
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
};

export default nextConfig;
