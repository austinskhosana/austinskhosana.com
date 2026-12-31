import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      {
        source: "/pitch/kale",
        destination: "/prototypes/kale",
        permanent: true,
      },
    ];
  },
  rewrites() {
    return [
      { source: "/kale-demo", destination: "/kale-demo/index.html" },
      {
        source: "/kale-demo/:demo(everyday-things|my-first-fashion-studio|my-first-game-studio)",
        destination: "/kale-demo/:demo/index.html",
      },
    ];
  },
  images: {
    unoptimized: true,
    qualities: [75, 100],
  },
};

export default nextConfig;
