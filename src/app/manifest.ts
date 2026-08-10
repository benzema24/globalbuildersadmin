import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Global Builders',
    short_name: 'Global Builders',
    description: 'International infrastructure and EPC contractor.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#191E24',
    icons: [
      {
        src: '/favicon.png',
        sizes: '64x64',
        type: 'image/png',
      },
    ],
  };
}
