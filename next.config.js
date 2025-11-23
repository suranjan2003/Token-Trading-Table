/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['axiom.trade'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  // Optimize for Vercel deployment
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
}

module.exports = nextConfig
