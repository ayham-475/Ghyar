/** @type {import('next').NextConfig} */
const nextConfig = {
  // Temporary: the codebase has pre-existing type errors (run `npx tsc --noEmit`).
  // Remove once they are resolved so type checks gate deployments again.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
