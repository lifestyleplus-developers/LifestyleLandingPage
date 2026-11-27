/** Web app manifest (Android home screen / install). Next.js serves this at /manifest.webmanifest. */
export default function manifest() {
  return {
    name: 'Lifestyle + AI',
    short_name: 'Lifestyle+AI',
    description: 'Lifestyle + AI builds modern web products with speed, clarity, and quality engineering.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
