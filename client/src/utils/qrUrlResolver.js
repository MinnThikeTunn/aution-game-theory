/**
 * Resolves the target join URL given an origin or custom URL override.
 * Ensures proper protocol (http:// or https://) and strips trailing slashes.
 */
export function resolveJoinUrl(origin = '', customUrl = '') {
  const raw = (customUrl && customUrl.trim()) ? customUrl.trim() : (origin || '').trim();
  if (!raw) return '';
  
  let formatted = raw;
  if (!/^https?:\/\//i.test(formatted)) {
    formatted = `https://${formatted}`;
  }
  return formatted.replace(/\/+$/, '');
}

/**
 * Builds the QR code API image endpoint URL for a given join URL.
 */
export function getQrCodeApiUrl(targetUrl, size = 150) {
  if (!targetUrl) return '';
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(targetUrl)}`;
}
