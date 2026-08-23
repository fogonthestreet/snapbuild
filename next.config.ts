import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/snapbuild",
  assetPrefix: "/snapbuild/",
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
