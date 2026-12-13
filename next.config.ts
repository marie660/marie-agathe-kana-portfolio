import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site lives at /en and /fr; the root opens the English version.
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
  // Lets phones and other computers on the local network use the dev server.
  allowedDevOrigins: ["192.168.1.166"],
  cacheComponents: true,
  partialPrefetching: true,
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
