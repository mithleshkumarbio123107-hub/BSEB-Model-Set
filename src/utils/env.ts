/**
 * Determines whether the app is running on the private Developer preview host
 * (e.g. `ais-dev-*` or localhost) versus the public Student shared URL (`ais-pre-*`).
 * Admin Panel and developer tools are strictly restricted to developer hosts.
 */
export function isDeveloperEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return (
    host.startsWith('ais-dev-') ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '[::1]'
  );
}
