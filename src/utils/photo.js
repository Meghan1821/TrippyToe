const LONGEST_SIDE = 1024; // enough to recognise a building, and a small upload on a phone

/**
 * Redraws a photo as a small JPEG data URL. The copy has only the pixels: where and when the
 * photo was taken (its EXIF data) never leaves the device. It also turns any format the
 * browser can show, such as an iPhone's HEIC in Safari, into one Gemini can read.
 */
export async function shrinkPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, LONGEST_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const pen = canvas.getContext('2d');
    pen.fillStyle = '#fff'; // JPEG has no transparency, and would turn it black
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.85);
  } catch {
    throw new Error('This file can’t be opened as a photo. Try a JPEG or PNG.');
  } finally {
    URL.revokeObjectURL(url);
  }
}
