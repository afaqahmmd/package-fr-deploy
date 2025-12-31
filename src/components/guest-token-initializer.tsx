"use client";

import { useEffect } from "react";
import { useAuthStore } from "../store/auth-store";

/**
 * Guest Token Initializer Component
 * This component ensures a guest token is created and stored in localStorage
 * for non-authenticated users as soon as they visit the app.
 */
export function GuestTokenInitializer() {
  // Subscribe to authentication state changes
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    // Only run on client-side
    if (typeof window === "undefined") return;

    // If user is not authenticated, ensure guest token exists
    if (!isAuthenticated) {
      const existingToken = localStorage.getItem("guest_token");

      if (!existingToken) {
        // Generate a new UUID
        const guestToken = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
          /[xy]/g,
          (c) => {
            const r = (Math.random() * 16) | 0;
            const v = c === "x" ? r : (r & 0x3) | 0x8;
            return v.toString(16);
          }
        );

        // Store it in localStorage
        localStorage.setItem("guest_token", guestToken);
        console.log("Guest token initialized:", guestToken);
      } else {
        console.log("Guest token already exists:", existingToken);
      }
    } else {
      console.log("User is authenticated, no guest token needed");
    }
  }, [isAuthenticated]); // Re-run when authentication state changes

  // This component doesn't render anything
  return null;
}
