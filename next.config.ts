import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/shop/:size", destination: "/shop", permanent: true },
      { source: "/checkout", destination: "/cart", permanent: true },
    ];
  },
};

export default nextConfig;
