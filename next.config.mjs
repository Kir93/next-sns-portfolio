/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  agentRules: false,
  // next dev가 심링크된 공유 AGENTS.md에 업그레이드 블록을 쓰지 않게 함
  experimental: { agentUpgrade: false },
  images: {
    minimumCacheTTL: 31536000,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'picsum.photos' }]
  }
};

export default nextConfig;
