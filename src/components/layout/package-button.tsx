"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BasketIcon from "@/src/components/icons/basket";
import { usePackageStore } from "@/src/store/packages-store";


export function PackageButton() {
  const router = useRouter();
  const { guestPackages } = usePackageStore();
  
  // Show draft items count + guest packages count
  const guestPackagesCount = guestPackages.length;

  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative"
      onClick={() => router.push("/packages")}
      title="My Packages"
    >
      <BasketIcon className="h-5! w-5! text-[#6E7E8C]" />
      {guestPackagesCount > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {guestPackagesCount}
        </Badge>
      )}
    </Button>
  );
}
