import type React from "react";
import { SuccessModalProvider } from "../providers/success-modal-provider";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return <SuccessModalProvider>{children}</SuccessModalProvider>;
}
