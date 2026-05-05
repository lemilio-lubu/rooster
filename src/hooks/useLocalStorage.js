import { useState, useEffect } from 'react';

/**
 * @template T
 * @param {string} key - localStorage key
 * @param {T} initialValue
 * @returns {[T, import('react').Dispatch<import('react').SetStateAction<T>>]}
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // quota exceeded or private browsing — silently fail
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
