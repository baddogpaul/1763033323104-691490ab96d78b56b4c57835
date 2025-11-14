/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Fix cross-origin warning
  experimental: {
    allowedDevOrigins: ['webcv-prod-856415.biela.dev'],
  },

  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Image optimization
  images: {
    domains: ['localhost', '127.0.0.1', 'webcv-prod-856415.biela.dev'],
    unoptimized: true,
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

module.exports = nextConfig;
