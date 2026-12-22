/** @type {import('next').NextConfig} */
const nextConfig = {
  // Changes on every deploy (Vercel commit SHA). Appended to our own CSS/JS
  // URLs in the root layout so browsers fetch the new files immediately
  // instead of waiting for an old cached copy to expire (no hard refresh).
  env: {
    ASSET_VERSION:
      (process.env.VERCEL_GIT_COMMIT_SHA || "").slice(0, 8) ||
      Date.now().toString(36),
  },
  async headers() {
    return [
      {
        // Images: cache for a day, then serve stale while refreshing in the
        // background. IMPORTANT: when replacing a picture, give the new file a
        // NEW filename (e.g. photo-v2.webp) so nobody sees the old one.
        source: "/assets/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Our CSS / JS: always revalidate (cheap 304 when unchanged), so an
        // edited file is picked up on the next page load.
        source: "/assets/:path((?:css|js)/.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
      {
        source: "/assets/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
