"use client";

import { Heart, MapPin, ShoppingBasket, Package, Users } from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Logout from "../icons/utility/logout";

interface SidebarNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function SidebarNavigation({
  activeTab,
  onTabChange,
}: SidebarNavigationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateUrl = (tab: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    console.log("params:", params);
    router.push(`/profile/?${params.toString()}`, { scroll: false });
  };

  const handleTabClick = (tab: string) => {
    if (tab === "packages") {
      router.push("/packages");
      return;
    }
    onTabChange(tab); // update state
    updateUrl(tab); // update URL
  };

  const menuItems = [
    { id: "orders", label: "Orders", icon: Package },
    { id: "profile", label: "Profile", icon: Users },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "packages", label: "My Packages", icon: ShoppingBasket },
    { id: "addresses", label: "Addresses", icon: MapPin },
  ];

  return (
    <aside className="w-full h-fit rounded-3xl overflow-hidden py-5 md:w-[260px] bg-[#F8FAFC] border-b md:border-r border-gray-200 ">
      <nav className="flex md:flex-col overflow-x-auto md:overflow-x-visible">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`flex items-center gap-3 px-4 py-3 md:py-4 whitespace-nowrap md:whitespace-normal border-b-2 md:border-b-0 md:border-x-2 transition-colors cursor-pointer  hover:text-teal-600 ${
                isActive
                  ? "border-teal-500 bg-teal-50 text-teal-600 md:bg-teal-50"
                  : "border-transparent text-gray-700 hover:bg-gray-50 md:hover:bg-gray-50"
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium ">{item.label}</span>
            </button>
          );
        })}
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 md:py-4 whitespace-nowrap md:whitespace-normal text-gray-700 hover:bg-gray-50 md:hover:bg-gray-50 border-b-2 md:border-b-0 md:border-l-4 border-transparent hover:text-red-500"
        >
          <Logout size={24} fill="#00000" />
          <span className="text-sm font-medium ">Logout</span>
        </Link>
      </nav>
    </aside>
  );
}
