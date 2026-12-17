/** @type {import('next').NextConfig} */
const isGHPages = process.env.GITHUB_PAGES === "1";

const nextConfig = {
  allowedDevOrigins: ["127.0.0.1", "*.vercel.run", "*.p4.mlaiworld.com"],
  reactStrictMode: true,
  // Static export only for the GitHub Pages deploy (GITHUB_PAGES=1 npm run build);
  // the normal build stays a standard Next.js app for any Node host.
  ...(isGHPages
    ? {
        output: "export",
        basePath: "/adapted-ai-tutor",
        images: { unoptimized: true },
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
