"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export interface ValueOption {
  id: string;
  label: string;
  count: number;
}

interface ValueFilterProps {
  title: string;
  options: ValueOption[] | undefined;
  selected: string[] | undefined;
  onChange: (value: string) => void;
}

export function ValueFilter({
  title,
  options = [],
  selected,
  onChange,
}: ValueFilterProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="mt-2">
      <Separator className="bg-gray-200 mb-2" />
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between w-full mb-2"
      >
        <h3 className="font-semibold text-sm">{title}</h3>
        {open ? <ChevronUp /> : <ChevronDown />}
      </button>

      {/* Options */}
      {open && (
        <div className="space-y-2">
          {options.map((opt) => (
            <label
              key={opt.id}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Checkbox
                checked={selected?.includes(opt.id)}
                onCheckedChange={() => onChange(opt.id)}
              />
              <span className="text-sm">
                {opt.label} ({opt.count})
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
