import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Turbopack scoped to this app when a lockfile also exists in a parent folder.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
