import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/eventy", destination: "/aktualnosci", permanent: true },
      { source: "/promocje", destination: "/aktualnosci", permanent: true },
    ];
  },
};

export default nextConfig;
