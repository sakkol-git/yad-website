import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";
import createNextIntlPlugin from "next-intl/plugin";
import withBundleAnalyzer from "@next/bundle-analyzer";

const withNextIntl = createNextIntlPlugin();
const analyzeBundle = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      {
        protocol: "https",
        hostname: "*.fbcdn.net",
      },
      {
        protocol: "https",
        hostname: "*.fna.fbcdn.net",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/loing",
        destination: "/login",
        permanent: true,
      },
      // Password sign-in is retired; staff use Google on the one sign-in page.
      {
        source: "/auth/forgot-password",
        destination: "/login",
        permanent: false,
      },
      {
        source: "/auth/reset-password",
        destination: "/login",
        permanent: false,
      },
      {
        source: "/about/financials",
        destination: "/report",
        permanent: true,
      },
      {
        source: "/services/homestay",
        destination: "/services",
        permanent: true,
      },
      // Program pages moved to names that match the brochures.
      { source: "/programs/dltc", destination: "/programs/dytp", permanent: true },
      {
        source: "/programs/community-schools",
        destination: "/programs/community-education",
        permanent: true,
      },
      {
        source: "/programs/porridge-for-hope",
        destination: "/programs/porridge-nutrition",
        permanent: true,
      },
      {
        source: "/about/governace",
        destination: "/about/governance",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Security headers + CSP are set per-request in src/proxy.ts (nonce-based CSP).
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default withSentryConfig(analyzeBundle(withNextIntl(nextConfig)), {
  silent: true,
  org: "yad-cambodia",
  project: "yad-website",
});
