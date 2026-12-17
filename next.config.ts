import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/seo-hp-demo",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
