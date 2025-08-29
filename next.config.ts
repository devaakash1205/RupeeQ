import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export', // ✅ Enables static export
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true, // ✅ Required for static image export
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'rupeeq.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
