import type { NextConfig } from "next";

const isGithubPagesBuild = process.env.GITHUB_ACTIONS === "true";
const repository = process.env.GITHUB_REPOSITORY;
const [repoOwner = "", repoName = ""] = repository?.split("/") ?? [];
const isUserSiteRepo =
  repoOwner.length > 0 && repoName === `${repoOwner}.github.io`;
const inferredBasePath =
  isGithubPagesBuild && repository && !isUserSiteRepo ? `/${repoName}` : "";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || inferredBasePath;

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["127.0.0.1"],
  output: isGithubPagesBuild ? "export" : undefined,
  trailingSlash: isGithubPagesBuild ? true : undefined,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    unoptimized: isGithubPagesBuild,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Add remotePatterns when hosting screenshots on a CDN:
    // remotePatterns: [{ protocol: "https", hostname: "example.com", pathname: "/images/**" }],
  },
  ...(isGithubPagesBuild
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }),
};

export default nextConfig;
