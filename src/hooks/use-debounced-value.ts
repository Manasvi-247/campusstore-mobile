import { useEffect, useState } from 'react';

export const MAX_DEBOUNCE_MS = 2000;

export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const delay = Math.min(Math.max(delayMs, 0), MAX_DEBOUNCE_MS);
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
