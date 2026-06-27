import type { NextConfig } from "next";

const systemUrl = process.env.NEXT_PUBLIC_SYSTEM_URL || "http://localhost:3001";

function safeOrigin(url: string): string {
  try {
    return new URL(url).origin;
  } catch {
    return "http://localhost:3001";
  }
}

const systemOrigin = safeOrigin(systemUrl);

const nextConfig: NextConfig = {
  async headers() {
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      `connect-src 'self' ${systemOrigin} https://basemaps.cartocdn.com https://tiles.basemaps.cartocdn.com https://tile.openstreetmap.org`,
      "font-src 'self'",
      `img-src 'self' data: blob: ${systemOrigin}`,
      "worker-src blob:",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
    ];
  },
};

export default nextConfig;
