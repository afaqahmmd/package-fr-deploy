"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMyOrders, getOrderDetails } from "@/src/lib/api/orders";
import { useOrdersStore } from "@/src/store/orders-store";
import type { MyOrder, MyOrdersResponse } from "@/src/types/order";
import { EmptyOrders } from "./empty-orders";
import { OrdersListView } from "./orders-list-view";
import { OrderDetailsView } from "./order-details-view";
import { TrackingDetailsView } from "./tracking-details-view";
import { CancelOrderScreen } from "./cancel-order-screen";
import { ReviewProductScreen } from "./review-product-screen";
import { useOrderDetailsMapper } from "@/src/lib/functions/map-order";
import { useSearchParams } from "next/navigation";

type OrdersView = "list" | "details" | "tracking" | "cancel" | "review";

interface Order {
  id: string;
  orderId: string;
  deliveryDate: string;
  status: "confirmed" | "delivered" | "cancelled";
  productImage: string;
  productName: string;
  itemCount: number;
}

export function OrdersSection() {
  const searchParams = useSearchParams();
  const viewParam = searchParams.get("view") as OrdersView | null;
  const orderIdParam = searchParams.get("orderId");

  const [currentView, setCurrentView] = useState<OrdersView>(viewParam || "list");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(orderIdParam || null);

  type ReviewProduct = {
    id: string;
    image: string;
    name: string;
    quantity: number;
    orderId: string;
  };

  const [selectedProductForReview, setSelectedProductForReview] =
    useState<ReviewProduct | null>(null);

  // Orders store (read-only subscription here)
  const orders = useOrdersStore((s) => s.orders);

  // Fetch orders via React Query and populate the store on success
  const { data: ordersData, isLoading: isQueryLoading } = useQuery({
    queryKey: ["myOrders"],
    queryFn: getMyOrders,
    retry: 1,
  });

  useEffect(() => {
    if (!ordersData) return;
    useOrdersStore.getState().setOrdersState(ordersData as MyOrdersResponse);
  }, [ordersData]);

  // Transform API orders to component format
  const transformOrders = (apiOrders: MyOrder[]): Order[] => {
    return apiOrders.map((order) => ({
      id: order.uuid,
      orderId: `#${order.uuid.slice(0, 12).toUpperCase()}`,
      deliveryDate: new Date(order.created_at).toLocaleDateString(),
      status:
        order.status === "PENDING"
          ? "confirmed"
          : order.status === "CANCELLED"
          ? "cancelled"
          : "delivered",
      productImage: order.items[0]?.product?.image || "/italian-pasta-2.jpg",
      productName: order.items[0]?.product?.title || "Product",
      itemCount: order.items.length,
    }));
  };

  const inProgressOrders: Order[] = orders
    ? transformOrders(
        orders.filter(
          (order) => order.status === "PENDING" || order.status === "CONFIRMED"
        )
      )
    : [];

  const completeOrders: Order[] = orders
    ? transformOrders(
        orders.filter(
          (order) => order.status === "DELIVERED" || order.status === "CANCELLED"
        )
      )
    : [];

  // Fetch selected order details when viewing details
  const {
    data: orderDetailsApi,
    isLoading: isOrderLoading,
  } = useQuery({
    queryKey: ["orderDetails", selectedOrderId],
    queryFn: () => (selectedOrderId ? getOrderDetails(selectedOrderId) : null),
    enabled: !!selectedOrderId && currentView === "details",
    retry: 1,
  });

  // Map API order details to OrderDetailsView props shape
  const mappedOrderDetails = useOrderDetailsMapper(orderDetailsApi);
  // const mappedOrderDetails = (() => {
  //   if (!orderDetailsApi) return null;
  //   const od = orderDetailsApi as unknown as Record<string, unknown>;

  //   const itemsArray = (od["items"] as unknown as Array<Record<string, unknown>> | undefined) || [];

  //   const mappedItems = itemsArray.map((it) => {
  //     const item = it as Record<string, unknown>;
  //     const product = item["product"] as Record<string, unknown> | undefined;
  //     const unitPrice = typeof item["unit_price"] === "number" ? (item["unit_price"] as number) : typeof item["price"] === "number" ? (item["price"] as number) : 0;
  //     const quantity = typeof item["quantity"] === "number" ? (item["quantity"] as number) : 1;

  //     return {
  //       id: (item["uuid"] as string) || (item["id"] as string) || "",
  //       image: (product && (product["image"] as string)) || "/placeholder.svg",
  //       name: (product && ((product["title"] as string) || (product["name"] as string))) || "Product",
  //       price: unitPrice,
  //       discount: (product && (typeof product["percentage_off"] === "number" ? (product["percentage_off"] as number) : 0)) || 0,
  //       quantity,
  //       weight: "",
  //     };
  //   });

  //   const subtotalVal = typeof od["sub_total"] === "number" ? (od["sub_total"] as number) : typeof od["subtotal"] === "number" ? (od["subtotal"] as number) : mappedItems.reduce((acc, it) => acc + (it.price * it.quantity), 0);

  //   const sa = od["shipping_address"] as Record<string, unknown> | undefined | null;

  //   const payment = od["payment"] as Record<string, unknown> | undefined;
  //   const user = od["user"] as Record<string, unknown> | undefined;

  //   const paymentMethodStr = typeof od["payment_method"] === "string" ? (od["payment_method"] as string) : payment && typeof payment["method"] === "string" ? (payment["method"] as string) : "";
  //   const userEmail = (sa && (typeof sa["email"] === "string" ? (sa["email"] as string) : (typeof sa["email_address"] === "string" ? (sa["email_address"] as string) : ""))) || (user && typeof user["email"] === "string" ? (user["email"] as string) : "") || "";

  //   return {
  //     orderId: (od["uuid"] as string) ? `#${(od["uuid"] as string).slice(0, 12).toUpperCase()}` : "#UNKNOWN",
  //     datePlaced: od["created_at"] ? new Date(od["created_at"] as string).toLocaleDateString() : "-",
  //     deliveryStatus: (od["delivery_status"] as string) || (od["status"] as string) || "Unknown",
  //     items: mappedItems,
  //     subtotal: subtotalVal,
  //     deliveryCharges: (typeof od["delivery_cost"] === "number" ? (od["delivery_cost"] as number) : typeof od["delivery_charges"] === "number" ? (od["delivery_charges"] as number) : typeof od["delivery_charge"] === "number" ? (od["delivery_charge"] as number) : 0),
  //     vat: typeof od["vat"] === "number" ? (od["vat"] as number) : 0,
  //     total: typeof od["total"] === "number" ? (od["total"] as number) : typeof od["grand_total"] === "number" ? (od["grand_total"] as number) : typeof od["final_total"] === "number" ? (od["final_total"] as number) : 0,
  //     paymentMethod: paymentMethodStr,
  //     email: userEmail,
  //     billingAddress: {
  //       fullName: (sa && (typeof sa["full_name"] === "string" ? (sa["full_name"] as string) : typeof sa["address_name"] === "string" ? (sa["address_name"] as string) : "")) || "",
  //       country: (sa && (typeof sa["country"] === "string" ? (sa["country"] as string) : "")) || "",
  //       apartment: (sa && (typeof sa["apartment_name"] === "string" ? (sa["apartment_name"] as string) : "")) || "",
  //       city: (sa && (typeof sa["city"] === "string" ? (sa["city"] as string) : "")) || "",
  //       state: (sa && (typeof sa["state"] === "string" ? (sa["state"] as string) : "")) || "",
  //       zipCode: (sa && (typeof sa["zip"] === "string" ? (sa["zip"] as string) : "")) || "",
  //     },
  //   };
  // })();


  const cancelOrderItems = [
    {
      id: "1",
      image: "/italian-pasta-2.jpg",
      name: "Kiwi Fresh Fruits",
      quantity: 3,
      orderId: "#9888000G9IK33",
    },
    {
      id: "2",
      image: "/italian-pasta-2.jpg",
      name: "Kiwi Fresh Fruits",
      quantity: 3,
      orderId: "#9888000G9IK33",
    },
  ];

  const productForReview = {
    id: "1",
    image: "/italian-pasta-2.jpg",
    name: "Kiwi Fresh Fruits",
    quantity: 3,
    orderId: "#9888000G9IK33",
  };

  const hasOrders = inProgressOrders.length > 0 || completeOrders.length > 0;

  const handleOrderClick = (orderId: string) => {
    setSelectedOrderId(orderId);
    setCurrentView(selectedOrderId === orderId ? "tracking" : "details");
  };

  const handleAddReview = (orderId: string) => {
    setSelectedOrderId(orderId);
    setSelectedProductForReview(productForReview);
    setCurrentView("review");
  };

  const handleCancelOrder = () => {
    setCurrentView("cancel");
  };

  const handleReorder = (orderId: string) => {
    console.log("[v0] Reorder clicked for order:", orderId);
    // Handle reorder logic here
  };

  const handleCancelItemsSubmit = (
    selectedItems: string[],
    reason?: string
  ) => {
    console.log("[v0] Cancel order items:", selectedItems, "Reason:", reason);
    setCurrentView("list");
  };

  const handleReviewSubmit = (rating: number, reviewText: string) => {
    console.log("[v0] Review submitted:", { rating, reviewText });
  };

  if (isQueryLoading) {
    return <div className="text-center py-8">Loading orders...</div>;
  }

  return (
    <div className="space-y-4">
      {!hasOrders ? (
        <EmptyOrders />
      ) : (
        <>
          {currentView === "list" && (
            <OrdersListView
              inProgressOrders={inProgressOrders}
              completeOrders={completeOrders}
              onOrderClick={handleOrderClick}
              onAddReview={handleAddReview}
              onCancelOrder={handleCancelOrder}
              onReorder={handleReorder}
            />
          )}

          {currentView === "details" && (
            <div className="relative">
              <button
                onClick={() => setCurrentView("list")}
                className="mb-4 text-teal-600 hover:text-teal-700 font-medium text-sm"
              >
                ← Back to Orders
              </button>
              {isOrderLoading ? (
                <div className="text-center py-8">Loading order details...</div>
              ) : !mappedOrderDetails ? (
                <div className="text-center py-8">Unable to load order details.</div>
              ) : (
                <OrderDetailsView
                  {...mappedOrderDetails}
                  onClose={() => setCurrentView("list")}
                />
              )}
            </div>
          )}

          {currentView === "tracking" && (
            <div className="relative">
              <button
                onClick={() => setCurrentView("list")}
                className="mb-4 text-teal-600 hover:text-teal-700 font-medium text-sm"
              >
                ← Back to Orders
              </button>
              <TrackingDetailsView
                orderUuid={selectedOrderId || ""}
                onViewDetails={() => setCurrentView("details")}
              />
            </div>
          )}

          {currentView === "cancel" && (
            <div className="relative">
              <button
                onClick={() => setCurrentView("list")}
                className="mb-4 text-teal-600 hover:text-teal-700 font-medium text-sm"
              >
                ← Back to Orders
              </button>
              <div className="bg-white rounded-lg p-6">
                <h2 className="text-xl font-bold mb-6 text-foreground">
                  Cancel Order
                </h2>
                <CancelOrderScreen
                  items={cancelOrderItems}
                  showReasonDropdown={true}
                  onCancel={handleCancelItemsSubmit}
                  onClose={() => setCurrentView("list")}
                />
              </div>
            </div>
          )}

          {currentView === "review" && (
            <div className="relative">
              <button
                onClick={() => setCurrentView("list")}
                className="mb-4 text-teal-600 hover:text-teal-700 font-medium text-sm"
              >
                ← Back to Orders
              </button>
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-foreground">
                  Add Your Review
                </h2>
                {selectedProductForReview && (
                  <ReviewProductScreen
                    product={selectedProductForReview}
                    onSubmitReview={handleReviewSubmit}
                    onClose={() => setCurrentView("list")}
                  />
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
