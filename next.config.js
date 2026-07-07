/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  transpilePackages: ['three'],
  experimental: {
    optimizePackageImports: ['three'],
  },
  images: { unoptimized: true },
  webpack: (config) => {
    config.externals.push({ 'utf-8-validate': 'commonjs utf-8-validate', 'bufferutil': 'commonjs bufferutil' });
    return config;
  },
  async rewrites() {
    return [
      {
        source: '/api/py/:path*',
        destination: 'http://localhost:8787/:path*'
      }
    ];
  }
};
module.exports = nextConfig;
