import type { NextConfig } from "next";
import { isIndexable } from "./lib/site";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  // Keep the site out of search engines until launch. Set here instead of
  // in the hosting config so it works the same on Netlify or Vercel.
  async headers() {
    if (isIndexable) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
