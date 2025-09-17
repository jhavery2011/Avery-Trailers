import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: "/shop", destination: "/shop/models", permanent: true },
      {
        source: "/in-stock/:path*",
        destination: "/shop/stock/",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
        port: "",
        pathname: "/api/portraits/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "shed-suite.appspot.com.storage.googleapis.com",
        port: "",
        search: "",
      },
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
      },
    ],
  },
};

export default nextConfig;
