"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

interface PriceRangeFilterProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}

export function PriceRangeFilter({
  min,
  max,
  value,
  onChange,
}: PriceRangeFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="pt-2">
      <Separator className="bg-gray-200 mb-2" />
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full mb-3"
      >
        <h3 className="font-semibold text-sm">Price Range</h3>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-primary" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="space-y-4">
          <Slider
            min={min}
            max={max}
            step={10}
            value={value}
            onValueChange={(val) => onChange(val as [number, number])}
            className="w-full text-teal-500 bg-teal-500"
          />
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Input
                type="number"
                value={value[0]}
                onChange={(e) =>
                  onChange([parseInt(e.target.value) || min, value[1]])
                }
                min={min}
                max={value[1]}
                className="text-center"
              />
            </div>
            <span className="text-sm text-muted-foreground">To</span>
            <div className="flex-1">
              <Input
                type="number"
                value={value[1]}
                onChange={(e) =>
                  onChange([value[0], parseInt(e.target.value) || max])
                }
                min={value[0]}
                max={max}
                className="text-center"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
