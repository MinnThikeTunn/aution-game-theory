/**
 * Resolves the socket URL for socket.io-client.
 * Returning undefined causes socket.io to connect to window.location.origin,
 * allowing Vite proxy or production relative paths to handle web sockets smoothly across Ngrok.
 */
export function resolveSocketUrl() {
  return undefined;
}
