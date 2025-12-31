"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  buttonText: string;
  onButtonClick: () => void;
  image?: string;
}

export function SuccessModal({
  isOpen,
  onClose,
  title,
  description,
  buttonText,
  onButtonClick,
  image = "/security-illustration.png",
}: SuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-md rounded-2xl bg-white p-8 shadow-2xl"
        // showCloseButton={true}
      >
        {/* Success Illustration */}
        <div className="w-full h-48 relative flex items-center justify-center">
          <Image
            src={image || "/logo.png"}
            alt="Success"
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>

        {/* Action Button */}
        <Button
          onClick={onButtonClick}
          className="w-full  font-semibold py-2.5 rounded-md transition-colors flex items-center justify-center gap-2"
          variant={"gradient"}
        >
          {buttonText}
          <ArrowRight size={18} />
        </Button>
      </DialogContent>
    </Dialog>
  );
}
