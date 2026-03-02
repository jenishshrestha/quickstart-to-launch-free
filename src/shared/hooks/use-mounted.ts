import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Hook to safely detect if the component has mounted/hydrated on the client.
 * Uses useSyncExternalStore to avoid "cascading render" warnings and hydration mismatches.
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true, // Client value
    () => false, // Server value
  );
}
