import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "br-orange-rice-bhylgrsh.storage.c-10.eu-central-1.aws.neon.tech",
        pathname: "/kuhrsa-public-media/**",
      },
    ],
  },
};

export default nextConfig;
