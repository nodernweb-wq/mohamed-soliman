const dev = process.env.NODE_ENV !== "production";
const R2 = (process.env.R2_PUBLIC_URL || "").replace(/\/$/, "");
const r2Origin = R2 ? new URL(R2).origin : "";
const r2Api = "https://*.r2.cloudflarestorage.com";
const firebase =
  "https://identitytoolkit.googleapis.com https://securetoken.googleapis.com";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${r2Origin}`,
  `media-src 'self' blob: ${r2Origin}`,
  "font-src 'self'",
  `connect-src 'self' ${r2Api} ${firebase}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  reactStrictMode: true,
  serverExternalPackages: [
    "firebase-admin",
    "@google-cloud/firestore",
    "@aws-sdk/client-s3",
    "@aws-sdk/s3-request-presigner",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 828, 1080, 1440, 1920],
    minimumCacheTTL: 31536000, // cache optimized images for a year => fewer re-optimizations
    qualities: [60, 68, 70, 72, 75, 80, 82, 85, 90],
    remotePatterns: [
      { protocol: "https", hostname: "*.r2.dev", pathname: "/**" },
      ...(R2
        ? [
            {
              protocol: "https",
              hostname: new URL(R2).hostname,
              pathname: "/**",
            },
          ]
        : []),
    ],
  },
  async headers() {
    const sec = [
      { key: "Content-Security-Policy", value: csp },
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    ];
    return [
      { source: "/:path*", headers: sec },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/admin",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};
