// STATIC_EXPORT=true builds a plain static site into out/ (used for GitHub Pages).
// NEXT_PUBLIC_BASE_PATH is the sub-path it is served under, e.g. "/resume".
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const securityHeaders = async () => [
  {
    source: "/(.*)",
    headers: [
      // SAMEORIGIN (not DENY) so the resume page can embed its own PDF;
      // still blocks other sites from framing us (clickjacking protection).
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ],
  },
  {
    source: "/assets/(.*)",
    headers: [
      { key: "Cache-Control", value: "public, max-age=3600, must-revalidate" },
    ],
  },
  // No custom Cache-Control for /_next/static: Next.js already serves those
  // files as immutable in production, and forcing it in dev makes browsers
  // keep running stale code after edits.
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // off: nothing uses it, and it forbids the force-static route config the export needs
  cacheComponents: false,
  ...(staticExport
    ? {
        output: "export",
        basePath: basePath || undefined,
        // GitHub Pages serves /page/index.html for /page/
        trailingSlash: true,
        // no image optimisation server on a static host
        images: { unoptimized: true },
        // custom headers need a server; a static host ignores them
      }
    : { headers: securityHeaders }),
};

export default nextConfig;
