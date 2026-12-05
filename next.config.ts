import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "foodjustice.de" },
      { protocol: "https", hostname: "publicdomainpictures.net" },
      { protocol: "https", hostname: "itp1.itopfile.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "ibb.co" },
      { protocol: "https", hostname: "**.supabase.co" }
    ]
  },
  async redirects() {
    return [
      { source: "/services", destination: "/digital-services", permanent: true },
      { source: "/learning", destination: "/learning-hub", permanent: true },
      { source: "/partnerships", destination: "/partners", permanent: true },
      { source: "/products", destination: "/shop", permanent: true }
    ];
  }
};

export default nextConfig;
