import { useCallback, useEffect, useState } from 'react';

const GUEST_TOKEN_KEY = 'guest_token';

/**
 * Custom hook to generate UUID
 * Format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
 */
export const useUUID = () => {
  const generateUUID = useCallback((): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }, []);

  return generateUUID;
};

/**
 * Custom hook to manage guest user token
 * Generates a UUID once and stores it in localStorage for persistent guest sessions
 * 
 * @returns Object with guestToken and clearGuestToken function
 */
export const useGuestToken = () => {
  const [guestToken, setGuestToken] = useState<string | null>(null);
  const generateUUID = useUUID();

  useEffect(() => {
    // Only run on client-side
    if (typeof window === 'undefined') return;

    // Check if token already exists in localStorage
    let token = localStorage.getItem(GUEST_TOKEN_KEY);

    // If no token exists, generate and store a new one
    if (!token) {
      token = generateUUID();
      localStorage.setItem(GUEST_TOKEN_KEY, token);
    }

    setGuestToken(token);
  }, [generateUUID]);

  /**
   * Clear guest token from localStorage
   * Useful when user logs in or creates an account
   */
  const clearGuestToken = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(GUEST_TOKEN_KEY);
      setGuestToken(null);
    }
  }, []);

  /**
   * Get guest token synchronously (for use in API calls)
   * This is useful when you need the token outside of React components
   */
  const getGuestToken = useCallback((): string => {
    if (typeof window === 'undefined') return '';
    
    let token = localStorage.getItem(GUEST_TOKEN_KEY);
    
    if (!token) {
      token = generateUUID();
      localStorage.setItem(GUEST_TOKEN_KEY, token);
    }
    
    return token;
  }, [generateUUID]);

  return {
    guestToken,
    getGuestToken,
    clearGuestToken,
  };
};
