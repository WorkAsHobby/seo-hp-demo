import path from "node:path";
import type { NextConfig } from "next";

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/$/, "");
const normalizedBasePath = rawBasePath
  ? rawBasePath.startsWith("/")
    ? rawBasePath
    : `/${rawBasePath}`
  : "";

const siteMode =
  (process.env.SITE_MODE ?? "demo").trim().toLowerCase() === "production"
    ? "production"
    : "demo";

const nextConfig: NextConfig = {
  output: "export",
  ...(normalizedBasePath ? { basePath: normalizedBasePath } : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_SITE_MODE: siteMode,
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
