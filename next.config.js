/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Permite imagens do Supabase Storage
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

module.exports = nextConfig
