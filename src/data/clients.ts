/**
 * Client logos for the grayscale strip.
 *
 * RULES
 * - All entries are PLACEHOLDERS; nothing renders until real entries exist.
 * - Only use logos you have permission to display.
 * - Put real logo files in /public/images/clients/ and reference them here.
 */

export interface Client {
  name: string;
  /** Local path or permitted remote URL, used with next/image. */
  logo: string;
  /** Real website URL of the client. */
  url: string;
  placeholder?: boolean;
}

export const clients: readonly Client[] = [
  // TODO(fill manually): real client name, logo path and website URL.
  { name: 'TODO: Client name', logo: '/images/clients/placeholder-1.svg', url: '', placeholder: true },
  // TODO(fill manually): second real client with permission to display their logo.
  { name: 'TODO: Client name', logo: '/images/clients/placeholder-2.svg', url: '', placeholder: true },
  // TODO(fill manually): third real client with permission to display their logo.
  { name: 'TODO: Client name', logo: '/images/clients/placeholder-3.svg', url: '', placeholder: true },
];

function isPlaceholder(value: string): boolean {
  return value.trim().length === 0 || /TODO|placeholder/i.test(value);
}

export const visibleClients: readonly Client[] = clients.filter(
  (client) =>
    client.placeholder !== true &&
    !isPlaceholder(client.name) &&
    !isPlaceholder(client.logo) &&
    client.url.trim().startsWith('https://'),
);
