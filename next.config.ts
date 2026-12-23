import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/shop/:size", destination: "/shop", permanent: false },
      { source: "/checkout", destination: "/cart", permanent: false },
    ];
  },
};

export default nextConfig;
