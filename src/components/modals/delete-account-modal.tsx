"use client";

import { useState } from "react";
import { AlertCircle, X } from "lucide-react";
import { deleteAccount } from "@/src/lib/api/auth";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";

interface DeleteAccountModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({
  onConfirm,
  onCancel,
}: DeleteAccountModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  // const [confirmText, setConfirmText] = useState("");

  const handleDelete = async () => {
    // Require user to type "DELETE" to confirm
    // if (confirmText.toUpperCase() !== "DELETE") {
    //   toast.error('Please type "DELETE" to confirm');
    //   return;
    // }

    setIsDeleting(true);

    try {
      const response = await deleteAccount();

      if (response && response.status) {
        toast.success(response.message || "Account deleted successfully");

        // Clear all stored data
        localStorage.clear();
        sessionStorage.clear();

        // Call onConfirm callback
        onConfirm();

        // Redirect to home page after a short delay
        setTimeout(() => {
          window.location.href = "/";
        }, 1000);
      } else {
        toast.error(response?.message || "Failed to delete account");
        setIsDeleting(false);
      }
    } catch (error: any) {
      console.error("Error deleting account:", error);
      toast.error(error.message || "An error occurred while deleting account");
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-sm w-full p-8 space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle size={32} className="text-red-500" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">Delete Account</h2>
          <p className="text-gray-600 text-sm">
            By deleting your account you will lose all your information, data,
            orders history, etc.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            onClick={onCancel}
            disabled={isDeleting}
            className="flex-1 px-4 py-2 border-2 border-teal-500 text-teal-600 hover:bg-teal-50 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            variant={"gradient"}
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex-1 px-4 py-2 bg-red-500 text-white hover:bg-red-600 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isDeleting ? "Deleting..." : "Delete Account"}
          </Button>
        </div>
      </div>
    </div>
  );
}
