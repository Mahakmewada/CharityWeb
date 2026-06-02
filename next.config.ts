import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output:"standalone",
  images: {
     remotePatterns: [
      {
        protocol: "http",
        hostname: "65.2.29.155",
        port: "5000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "3.108.228.222",
        port: "5000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.i4hope.org",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;