/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Images / fonts: rarely change, cache hard at the CDN and in browsers.
        source: "/assets/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        // CSS / JS keep their filenames, so allow a short cache + revalidation.
        source: "/assets/:path((?:css|js|fonts)/.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
