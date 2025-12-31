"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { OrderCard } from "./order-card";

interface Order {
  id: string;
  orderId: string;
  deliveryDate: string;
  status: "confirmed" | "delivered" | "cancelled";
  productImage: string;
  productName: string;
  itemCount: number;
}

interface OrdersListViewProps {
  inProgressOrders: Order[];
  completeOrders: Order[];
  onOrderClick?: (orderId: string) => void;
  onAddReview?: (orderId: string) => void;
  onCancelOrder?: (orderId: string) => void;
  onReorder?: (orderId: string) => void;
}

export function OrdersListView({
  inProgressOrders,
  completeOrders,
  onOrderClick,
  onAddReview,
  onCancelOrder,
  onReorder,
}: OrdersListViewProps) {
  const [orderType, setOrderType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("default");

  const filteredInProgress =
    orderType === "all" || orderType === "progress" ? inProgressOrders : [];
  const filteredComplete =
    orderType === "all" || orderType === "complete" ? completeOrders : [];

  const getActionHandler = (order: Order) => {
    console.log("details for order:", order);
    if (order.status === "confirmed") {
      return () => onOrderClick?.(order.id);
    } else if (order.status === "delivered") {
      return () => onAddReview?.(order.id);
    } else if (order.status === "cancelled") {
      return () => onReorder?.(order.id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4 items-center justify-between">
        <h1 className="text-2xl font-semibold text-foreground">Orders</h1>
        <div className="flex gap-4 items-center justify-end">
          <Select value={orderType} onValueChange={setOrderType}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Order Type" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="progress">In Progress</SelectItem>
              <SelectItem value="complete">Completed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="default">Default</SelectItem>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* In Progress Orders */}
      {filteredInProgress.length > 0 && (
        <div>
          <h2 className="text-lg font-medium text-foreground mb-4">
            In Progress{" "}
            <span className="text-foreground/60 text-sm">
              ({filteredInProgress.length} item
              {filteredInProgress.length !== 1 ? "s" : ""})
            </span>
          </h2>
          <div className="space-y-4">
            {filteredInProgress.map((order) => (
              <OrderCard
                key={order.id}
                orderId={order.orderId}
                deliveryDate={order.deliveryDate}
                status={order.status}
                productImage={order.productImage}
                productName={order.productName}
                itemCount={order.itemCount}
                onAction={getActionHandler(order)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Complete Orders */}
      {filteredComplete.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Complete{" "}
            <span className="text-foreground/60 text-sm">
              ({filteredComplete.length} item
              {filteredComplete.length !== 1 ? "s" : ""})
            </span>
          </h2>
          <div className="space-y-4">
            {filteredComplete.map((order) => (
              <OrderCard
                key={order.id}
                orderId={order.orderId}
                deliveryDate={order.deliveryDate}
                status={order.status}
                productImage={order.productImage}
                productName={order.productName}
                itemCount={order.itemCount}
                onAction={getActionHandler(order)}
              />
            ))}
          </div>
        </div>
      )}

      {filteredInProgress.length === 0 && filteredComplete.length === 0 && (
        <div className="text-center py-8">
          <p className="text-foreground/60">No orders found</p>
        </div>
      )}
    </div>
  );
}
