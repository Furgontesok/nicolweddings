import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/bemutatkozom", destination: "/rolam", permanent: true },
      { source: "/ingyenes-konzultacio", destination: "/szolgaltatasok", permanent: true },
      { source: "/gyakori-kerdesek", destination: "/gyik", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Kevesebb képváltozat és hosszú gyorsítótár, hogy a Vercel képoptimalizálási keret (cache writes) ne fogyjon el.
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zhythnucniajjvtyhiyu.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
