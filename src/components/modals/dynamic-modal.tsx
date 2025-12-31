"use client";

import { ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DynamicModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "confirmation" | "review" | "success";
  title: string;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  loading?: boolean;
  variant?: "default" | "danger";
}

export function DynamicModal({
  isOpen,
  onClose,
  type,
  title,
  description,
  icon,
  children,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
  variant = "default",
}: DynamicModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-sm w-full relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          {/* Icon */}
          {icon && <div className="flex justify-center mb-4">{icon}</div>}

          {/* Title */}
          <h2 className="text-xl font-semibold text-center mb-2 text-foreground">
            {title}
          </h2>

          {/* Description */}
          {description && (
            <p className="text-center text-gray-600 text-sm mb-6">
              {description}
            </p>
          )}

          {/* Children Content */}
          {children && <div className="mb-6">{children}</div>}

          {/* Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => {
                onCancel?.();
                onClose();
              }}
              disabled={loading}
              className="flex-1"
            >
              {cancelText}
            </Button>
            <Button
              onClick={() => {
                onConfirm?.();
                // Don't close immediately for success states
                if (type !== "success") {
                  onClose();
                }
              }}
              disabled={loading}
              className={`flex-1 ${
                variant === "danger"
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-teal-600 hover:bg-teal-700"
              }`}
            >
              {loading ? "Loading..." : confirmText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
