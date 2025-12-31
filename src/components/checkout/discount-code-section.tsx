"use client";

import { Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Check, X } from "lucide-react";

interface DiscountCodeSectionProps {
  control: any;
  onApply?: (code: string) => void;
  onRemove?: () => void;
  appliedCode?: string | null;
  isApplying?: boolean;
}

export function DiscountCodeSection({
  control,
  onApply,
  onRemove,
  appliedCode,
  isApplying,
}: DiscountCodeSectionProps) {
  const [localCode, setLocalCode] = useState("");

  const handleApply = () => {
    if (localCode.trim()) {
      onApply?.(localCode);
    }
  };

  const handleRemove = () => {
    setLocalCode("");
    onRemove?.();
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold">Discount code</h3>
      
      {appliedCode ? (
        <div className="flex items-center justify-between gap-2 p-3 bg-green-50 border border-green-200 rounded">
          <div className="flex items-center gap-2">
            <Check size={18} className="text-green-600" />
            <div>
              <p className="text-sm font-medium text-green-700">Discount Applied</p>
              <p className="text-xs text-green-600">{appliedCode}</p>
            </div>
          </div>
          <Button
            type="button"
            onClick={handleRemove}
            disabled={isApplying}
            size="sm"
            variant="ghost"
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <X size={18} />
          </Button>
        </div>
      ) : (
        <div className="flex gap-2">
          <Controller
            control={control}
            name="discountCode"
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Enter discount code"
                className="flex-1"
                value={localCode}
                onChange={(e) => setLocalCode(e.target.value)}
                disabled={isApplying}
              />
            )}
          />
          <Button
            type="button"
            onClick={handleApply}
            disabled={isApplying || !localCode.trim()}
            className="px-6"
            variant={"gradient"}
          >
            {isApplying ? "Applying..." : "Apply"}
          </Button>
        </div>
      )}
    </div>
  );
}
