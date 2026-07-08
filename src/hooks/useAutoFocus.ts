import { useEffect, useRef } from 'react';

export function useAutoFocus<T extends HTMLElement>(shouldFocus: boolean = true) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!shouldFocus) return;
    const timer = setTimeout(() => {
      ref.current?.focus();
    }, 0);
    return () => clearTimeout(timer);
  }, [shouldFocus]);

  return ref;
}
