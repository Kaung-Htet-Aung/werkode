import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  eslint: {
    dirs: ["src"],
  },
  images: {
    domains: [],
  },
};

export default nextConfig;
