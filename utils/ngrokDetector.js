/**
 * Parses raw JSON response from Ngrok local API (http://127.0.0.1:4040/api/tunnels).
 * @param {object} apiData
 * @returns {string|null} The public URL or null.
 */
export function parseNgrokApiResponse(apiData) {
  if (!apiData || !Array.isArray(apiData.tunnels) || apiData.tunnels.length === 0) {
    return null;
  }
  const httpsTunnel = apiData.tunnels.find(t => t.proto === 'https' || (t.public_url && t.public_url.startsWith('https://')));
  const tunnel = httpsTunnel || apiData.tunnels[0];
  return tunnel && tunnel.public_url ? tunnel.public_url : null;
}

/**
 * Attempts to auto-detect a running Ngrok tunnel URL from process.env or local Ngrok API.
 * @returns {Promise<string|null>}
 */
export async function getNgrokUrl() {
  if (process.env.NGROK_URL) {
    return process.env.NGROK_URL.trim();
  }
  try {
    const res = await fetch('http://127.0.0.1:4040/api/tunnels', { signal: AbortSignal.timeout(1000) });
    if (res.ok) {
      const data = await res.json();
      return parseNgrokApiResponse(data);
    }
  } catch (err) {
    // Ngrok local API is offline or unreachable
  }
  return null;
}
