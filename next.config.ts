import type { NextConfig } from "next";

// "export" turns the whole site into plain files in /out, so any static host can serve it.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  devIndicators: false,
};

export default config;
