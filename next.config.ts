import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  serverExternalPackages: ["ffmpeg-static"],
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    const noIndex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/admin", headers: noIndex },
      ...(process.env.SITE_INDEXABLE === "true" ? [] : [{ source: "/:path*", headers: noIndex }]),
    ];
  },
  experimental: process.platform === "win32" ? {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  } : undefined,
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
