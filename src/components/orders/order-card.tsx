import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";

interface OrderCardProps {
  orderId: string;
  deliveryDate: string;
  status: "confirmed" | "delivered" | "cancelled";
  productImage: string;
  productName: string;
  itemCount: number;
  onAction?: () => void;
}

const statusConfig = {
  confirmed: {
    label: "Confirmed",
    color: "bg-teal-100 text-teal-700 border-0",
    buttonLabel: "Order Details",
  },
  delivered: {
    label: "Delivered",
    color: "bg-green-100 text-green-700 border-0",
    buttonLabel: "Add Review",
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-100 text-red-700 border-0",
    buttonLabel: "Reorder",
  },
};

export function OrderCard({
  orderId,
  deliveryDate,
  status,
  productImage,
  productName,
  itemCount,
  onAction,
}: OrderCardProps) {
  const config = statusConfig[status];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-foreground mb-1">
            {deliveryDate}
          </p>
          <Badge className={config.color}>{config.label}</Badge>
        </div>
        <Button
          variant="outline"
          className="text-teal-600 border-teal-600 hover:bg-teal-50"
          onClick={onAction}
        >
          {config.buttonLabel} <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      <div className="flex gap-4">
        <Image
          src={productImage || "/logo.png"}
          alt={productName}
          width={80}
          height={80}
          className="rounded object-cover"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-foreground">{productName}</h3>
          <p className="text-sm text-foreground/60">{itemCount} items</p>
          <p className="text-sm text-foreground/60">Order ID: {orderId}</p>
        </div>
      </div>
    </div>
  );
}
