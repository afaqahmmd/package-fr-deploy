"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";

interface RatingFilterProps {
  value: number;
  onChange: (value: number) => void;
}

export function RatingFilter({ value, onChange }: RatingFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="pt-2">
      <Separator className="bg-gray-200 mb-2" />
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full mb-3"
      >
        <h3 className="font-semibold text-sm">Product Rating</h3>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-primary" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-primary">
              {value} Stars Or More
            </span>
            {/* <span className="text-xs text-muted-foreground">(889)</span> */}
          </div>
          <Slider
            min={2}
            max={5}
            step={0.5}
            value={[value]}
            onValueChange={(val) => onChange(val[0])}
            className="w-full bg-teal-500 text-teal-500"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>2</span>
            <span>5</span>
          </div>
        </div>
      )}
    </div>
  );
}
