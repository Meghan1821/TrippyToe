/**
 * Returns the photo URL for the width we actually render, so a 48px thumbnail
 * doesn't download a 1200px photo. Unsplash resizes on request; photos stored in
 * public/photos have a small "-400" copy next to the full one. Other URLs pass through.
 */
export function sizedImage(url, width) {
  if (!url) return url;
  if (url.startsWith('/photos/')) {
    return width <= 400 ? url.replace(/\.jpg$/, '-400.jpg') : url;
  }
  if (!url.includes('images.unsplash.com')) return url;
  try {
    const u = new URL(url);
    u.searchParams.set('w', String(width));
    u.searchParams.set('auto', 'format');
    if (!u.searchParams.has('q')) u.searchParams.set('q', '75');
    return u.toString();
  } catch {
    return url;
  }
}
