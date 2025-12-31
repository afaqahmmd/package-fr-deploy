"use client";

import { useState } from "react";

import { AlertCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DynamicModal } from "../modals/dynamic-modal";

interface OrderItem {
  id: string;
  image: string;
  name: string;
  quantity: number;
  orderId: string;
}

interface CancelOrderScreenProps {
  items: OrderItem[];
  showReasonDropdown?: boolean;
  onCancel?: (selectedItems: string[], reason?: string) => void;
  onClose?: () => void;
}

export function CancelOrderScreen({
  items,
  showReasonDropdown = false,
  onCancel,
  onClose,
}: CancelOrderScreenProps) {
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [cancellationReason, setCancellationReason] = useState<string>("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const toggleItem = (itemId: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const handleCancelClick = () => {
    if (selectedItems.size > 0) {
      setShowConfirmModal(true);
    }
  };

  const handleConfirmCancel = () => {
    const selectedArray = Array.from(selectedItems);
    onCancel?.(selectedArray, cancellationReason || undefined);
    setShowConfirmModal(false);
  };

  const cancellationReasons = [
    "No Reason",
    "Changed my mind",
    "Found better price",
    "Delivery time too long",
    "Quality concerns",
    "Other",
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 bg-background border border-gray-200 rounded-lg"
          >
            <Checkbox
              id={`item-${item.id}`}
              checked={selectedItems.has(item.id)}
              onCheckedChange={() => toggleItem(item.id)}
              className="mt-1"
            />
            <img
              src={item.image || "/logo.png"}
              alt={item.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-medium text-foreground">{item.name}</h3>
              <p className="text-sm text-gray-500">{item.quantity} Items</p>
              <p className="text-xs text-gray-400">Order ID: {item.orderId}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Reason Dropdown */}
      {showReasonDropdown && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Reason for cancellation
          </label>
          <Select
            value={cancellationReason}
            onValueChange={setCancellationReason}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="No Reason" />
            </SelectTrigger>
            <SelectContent>
              {cancellationReasons.map((reason) => (
                <SelectItem key={reason} value={reason}>
                  {reason}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Cancel Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleCancelClick}
          disabled={selectedItems.size === 0}
          variant={"gradient"}
        >
          Cancel Items →
        </Button>
      </div>

      {/* Confirmation Modal */}
      <DynamicModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        type="confirmation"
        title="Cancel items"
        description="Are you sure you want to cancel items"
        icon={
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-teal-600" />
          </div>
        }
        confirmText="Cancel"
        cancelText="Confirm"
        onConfirm={handleConfirmCancel}
        variant="danger"
      />
    </div>
  );
}
