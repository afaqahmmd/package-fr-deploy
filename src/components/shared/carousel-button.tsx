"use client";

import { ButtonHTMLAttributes } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils"; // optional utility if you use clsx/twMerge

interface CarouselButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "left" | "right";
}

export function CarouselButton({
  direction,
  className,
  ...props
}: CarouselButtonProps) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;

  return (
    <button
      {...props}
      aria-label={`Scroll ${direction}`}
      className={cn(
        "absolute top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/90 shadow-md hover:scale-105 transition-transform",
        direction === "left" ? "left-0" : "right-0",
        className
      )}
    >
      <Icon className="w-5 h-5 text-gray-800" />
    </button>
  );
}
