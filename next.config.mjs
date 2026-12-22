/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Cada aparelho recebe a foto no tamanho e no formato certos, em vez do arquivo original
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400, // 31 dias
  },
}

export default nextConfig
