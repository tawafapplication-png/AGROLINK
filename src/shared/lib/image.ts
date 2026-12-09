/**
 * Placeholder image helper. Replace with your own files in /public/images
 * (e.g. return `/images/${key}.jpg`) once you have the real photos.
 */
export function img(key: string, w = 1200, h = 800) {
  return `https://picsum.photos/seed/${encodeURIComponent(key)}/${w}/${h}`;
}
