import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static export: `npm run build` writes the site to /out (free static hosting).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
