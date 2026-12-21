/**
 * Rewrites an Unsplash URL to the width we actually render, so a 48px
 * thumbnail doesn't download a 1200px photo. Other URLs pass through.
 */
export function sizedImage(url, width) {
  if (!url || !url.includes('images.unsplash.com')) return url;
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
