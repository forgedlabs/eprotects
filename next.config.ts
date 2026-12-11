import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root; a stray lockfile in a parent folder otherwise gets picked up.
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  productionBrowserSourceMaps: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
};

export default nextConfig;
