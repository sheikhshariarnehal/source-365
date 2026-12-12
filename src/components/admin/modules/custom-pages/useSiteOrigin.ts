import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** The site origin (e.g. https://source365.com) on the client; empty during SSR. */
export function useSiteOrigin(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => '',
  );
}
