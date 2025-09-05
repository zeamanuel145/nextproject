import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pinimg.com",
        pathname: "/**", // allow all image paths
      },
    ],
  },
  experimental: {
    ppr: 'incremental',
  },
  devIndicators: {
    position: "bottom-right",
  },
};

export default nextConfig;
