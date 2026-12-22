import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites() {
    return [
      { source: "/kale-demo", destination: "/kale-demo/index.html" },
      {
        source: "/kale-demo/:demo(everyday-things|my-first-fashion-studio)",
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
