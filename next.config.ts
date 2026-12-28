import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", "prisma"],
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/robot.txt",
        destination: "/robots.txt",
        permanent: true,
      },
      {
        source: "/offers",
        destination: "/",
        permanent: true,
      },
      {
        source: "/attraction",
        destination: "/attractions",
        permanent: true,
      },
      {
        source: "/services/parlour",
        destination: "/services/beauty-parlour",
        permanent: true,
      },
      {
        source: "/services/grooming-saloon",
        destination: "/services/saloon",
        permanent: true,
      },
      {
        source: "/booking",
        destination: "https://hotelrajhansinternational.bookingjini.in/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
