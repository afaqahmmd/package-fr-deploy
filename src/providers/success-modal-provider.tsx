"use client";

import { createContext, useContext, type ReactNode } from "react";
import { SuccessModal } from "@/src/components/modals/success-modal";
import { useSuccessModal } from "../components/hooks/use-success-modal";

interface SuccessModalContextType {
  openSuccessModal: (config: any) => void;
  closeSuccessModal: () => void;
}

const SuccessModalContext = createContext<SuccessModalContextType | undefined>(
  undefined
);

export function SuccessModalProvider({ children }: { children: ReactNode }) {
  const { isOpen, config, openSuccessModal, closeSuccessModal } =
    useSuccessModal();

  return (
    <SuccessModalContext.Provider
      value={{ openSuccessModal, closeSuccessModal }}
    >
      {children}
      {config && (
        <SuccessModal
          isOpen={isOpen}
          onClose={closeSuccessModal}
          title={config.title}
          description={config.description}
          buttonText={config.buttonText}
          onButtonClick={config.onButtonClick}
          image={config.image}
        />
      )}
    </SuccessModalContext.Provider>
  );
}

export function useSuccessModalContext() {
  const context = useContext(SuccessModalContext);
  if (!context) {
    throw new Error(
      "useSuccessModalContext must be used within SuccessModalProvider"
    );
  }
  return context;
}
