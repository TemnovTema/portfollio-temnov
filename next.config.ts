import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  // cacheComponents: true,
  reactCompiler: true,
  // typedRoutes: true,

  experimental: {
    typedEnv: true,
  },

  logging: {
    browserToTerminal: true,
  },

  images: {
    qualities: [70, 100],
  },
  transpilePackages: ['next-mdx-remote'],
  async redirects() {
    return [
      ...['concepts', 'graphics', 'vibecode'].map(category => ({
        source: `/archive/${category}`, destination: '/archive', permanent: true,
      })),
      {source: '/archive/case-:id(7|8|9)', destination: '/archive/case-17', permanent: true},
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {key: 'X-Content-Type-Options', value: 'nosniff'},
          {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
          {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()'},
          {key: 'X-Frame-Options', value: 'DENY'},
        ],
      },
    ]
  },
}

export default nextConfig
