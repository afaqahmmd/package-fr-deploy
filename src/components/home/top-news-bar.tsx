"use client";

interface TopNewsBarProps {
  text: string;
}

export default function TopNewsBar({ text }: TopNewsBarProps) {
  return (
    <div className="sticky top-0 z-50 w-full overflow-hidden bg-linear-to-r from-teal-400 to-cyan-500 py-2">
      <div className="relative whitespace-nowrap">
        <div className="animate-marquee inline-block">
          <span className="mx-8 text-white text-sm font-medium">{text}</span>
          <span className="mx-8 text-white text-sm font-medium">{text}</span>
          <span className="mx-8 text-white text-sm font-medium">{text}</span>
          <span className="mx-8 text-white text-sm font-medium">{text}</span>
          <span className="mx-8 text-white text-sm font-medium">{text}</span>
        </div>
      </div>
    </div>
  );
}
