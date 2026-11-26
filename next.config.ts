import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // There is a second lockfile higher up the home directory. Pin the workspace
  // root so Next does not infer the wrong one.
  turbopack: {
    root: path.resolve("."),
  },
};

export default nextConfig;
