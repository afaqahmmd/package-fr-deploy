"use client";

import { AddressesSection } from "@/src/components/addresses/addresses-section";
import { OrdersSection } from "@/src/components/orders/order-section";
import { ProfileSection } from "@/src/components/profile/profile-section";
import { SidebarNavigation } from "@/src/components/shared/sidebar-navigation";
import { WishlistSection } from "@/src/components/wishlist/wishlist-section";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { set } from "react-hook-form";

export default function MainProfilePage() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  console.log("tabParam", tabParam);
  const [activeTab, setActiveTab] = useState(() => {
    return tabParam || "wishlist";
  });

  const renderContent = () => {
    switch (activeTab) {
      case "orders":
        return (
          <Suspense>
            <OrdersSection />
          </Suspense>
        );
      case "profile":
        return (
          <Suspense>
            <ProfileSection />
          </Suspense>
        );
      case "wishlist":
        return (
          <Suspense>
            <WishlistSection />
          </Suspense>
        );
      case "addresses":
        return (
          <Suspense>
            <AddressesSection />
          </Suspense>
        );
      default:
        return (
          <Suspense>
            <WishlistSection />
          </Suspense>
        );
    }
  };

  return (
    <>
      <div className="flex flex-col md:flex-row w-[85vw] mx-auto ">
        <Suspense>
          <SidebarNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </Suspense>
        <main className="flex-1 md:pl-8 ">
          <Suspense fallback={<div>Loading...</div>}>
            {renderContent()}
          </Suspense>
        </main>
      </div>
    </>
  );
}
