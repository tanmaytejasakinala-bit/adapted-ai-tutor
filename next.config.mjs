/** @type {import('next').NextConfig} */
const pagesExport = process.env.GITHUB_PAGES === "1";

const nextConfig = {
  allowedDevOrigins: ["127.0.0.1", "*.vercel.run", "*.p4.mlaiworld.com"],
  reactStrictMode: true,
  ...(pagesExport ? { output: "export", basePath: "/adapted-ai-tutor", trailingSlash: true } : {}),
};

export default nextConfig;
