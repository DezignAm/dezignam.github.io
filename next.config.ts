import type { NextConfig } from "next";

// A content site exported as static files (GitHub Pages). Every page is
// pre-rendered at build time. NEXT_PUBLIC_BASE_PATH is the sub-path the site is
// served from: empty for https://dezignam.github.io (set by the deploy
// workflow), "/<repo>" for a project site like https://<user>.github.io/<repo>/; leave
// it empty on a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // No image optimisation server on static hosting: a loader that only
    // adds the base path to local images.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
