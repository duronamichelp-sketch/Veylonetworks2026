import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Open Headway',
    short_name: 'Open Headway',
    description: 'Progress through connection. Your professional business network.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#07111e',
    theme_color: '#07111e',
    icons: [
      { src: '/icon?v=open-headway-logo', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/large-icon?v=open-headway-logo', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
