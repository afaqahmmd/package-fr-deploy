"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface SizeOption {
  id: string;
  label: string;
  count: number;
}

interface SizeFilterProps {
  sizes: SizeOption[];
  selectedSizes: string[];
  onSizeChange: (sizeId: string) => void;
  title?: string;
}

export function SizeFilter({
  sizes,
  selectedSizes,
  onSizeChange,
  title = "Size",
}: SizeFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="pt-2">
      <Separator className="bg-gray-200 mb-2" />
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full mb-3"
      >
        <h3 className="font-semibold text-sm">{title}</h3>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-primary" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="space-y-3">
          {sizes.map((size) => (
            <div key={size.id} className="flex items-center gap-2">
              <Checkbox
                id={size.id}
                checked={selectedSizes.includes(size.id)}
                onCheckedChange={() => onSizeChange(size.id)}
                className="text-teal-500"
              />
              <Label
                htmlFor={size.id}
                className="text-sm font-medium cursor-pointer flex-1"
              >
                {size.label}
              </Label>
              {/* <span className="text-xs text-muted-foreground">
                ({size.count})
              </span> */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
