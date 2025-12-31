"use client";

import { ReactNode, useRef } from "react";

interface CarouselContainerProps {
  children: ReactNode;
  className?: string;
}

export function CarouselContainer({
  children,
  className,
}: CarouselContainerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<number | null>(null);
  const touchEndRef = useRef<number | null>(null);

  const scrollByAmount = (amount: number) => {
    containerRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  const scrollLeft = () =>
    scrollByAmount(-(document.documentElement.clientWidth < 640 ? 300 : 360));
  const scrollRight = () =>
    scrollByAmount(document.documentElement.clientWidth < 640 ? 300 : 360);

  const handleTouchStart = (e: React.TouchEvent) =>
    (touchStartRef.current = e.touches[0].clientX);
  const handleTouchMove = (e: React.TouchEvent) =>
    (touchEndRef.current = e.touches[0].clientX);
  const handleTouchEnd = () => {
    if (touchStartRef.current == null || touchEndRef.current == null) return;
    const distance = touchStartRef.current - touchEndRef.current;
    if (distance > 60) scrollRight();
    else if (distance < -60) scrollLeft();
    touchStartRef.current = touchEndRef.current = null;
  };

  return (
    <div className="relative w-full">
      {/* Optional external controls could be placed here */}
      <div
        ref={containerRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`flex gap-2 overflow-x-auto scroll-smooth py-2 snap-x snap-mandatory scrollbar-hide ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
