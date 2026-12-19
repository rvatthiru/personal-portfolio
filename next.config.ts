import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // This repo is also cloned inside a parent folder that has its own lockfile.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
