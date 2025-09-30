import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  // Habilitar PWA
  // generateBuildId: async () => {
  //   return 'my-build-id'
  // },
};

export default nextConfig;
