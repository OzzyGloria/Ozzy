import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Everything except /api/book is static — Next pre-renders it at build time.
  reactStrictMode: true,
};

export default nextConfig;
