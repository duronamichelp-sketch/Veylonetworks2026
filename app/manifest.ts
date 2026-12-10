import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Open Orbit',
    short_name: 'Open Orbit',
    description: 'Meet beyond your usual circle. Your professional business network.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#07111e',
    theme_color: '#07111e',
    icons: [
      { src: '/icon?v=open-orbit-logo', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/large-icon?v=open-orbit-logo', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
