import bundleAnalyzer from '@next/bundle-analyzer';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const projectRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Enable static HTML export for Afrihost deployment
  outputFileTracingRoot: projectRoot,
  trailingSlash: true, // Add trailing slashes for Apache compatibility
  reactStrictMode: true,
  images: {
    // Static export cannot run the Next.js image optimiser on request, so use
    // a custom loader that serves pre-built responsive WebP variants created
    // by `npm run optimize-images`.
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    deviceSizes: [480, 768, 1280, 1920],
    imageSizes: [160, 320],
  },
}

export default withBundleAnalyzer(nextConfig);
