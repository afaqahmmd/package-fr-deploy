"use client";

import React, { useState } from "react";
import { CategoryCarousel } from "../home/category-carousel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { CustomButton } from "../shared/gradient-button";
import { CirclePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import TrashIcon from "@/src/components/icons/utility/trash";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchPackageById,
  removeProductFromPackage,
} from "@/src/lib/api/packages";
import HomeIcon from "@/src/components/icons/home";
import ArrowRight from "@/src/components/icons/arrow-right";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { useAuthStore } from "@/src/store/auth-store";

const PackageEdit = ({ id }: { id: string }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [removingItemId, setRemovingItemId] = useState<string | null>(null);
  const { isAuthenticated } = useAuthStore();

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="w-full bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Login Required</h2>
          <p className="text-gray-600 mb-6">
            You need to be logged in to edit packages. Please log in or create
            an account to continue.
          </p>
          <div className="flex gap-3 justify-center">
            <CustomButton onClick={() => router.push("/login")}>
              Login
            </CustomButton>
            <CustomButton
              onClick={() => router.push("/register")}
              className="bg-gray-500"
            >
              Register
            </CustomButton>
          </div>
        </div>
      </div>
    );
  }

  const {
    data: pkg,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["package", id],
    queryFn: () => fetchPackageById(id),
    enabled: !!id && isAuthenticated,
  });

  const handleRemove = async (itemUuid: string) => {
    if (!pkg) return;

    if (
      !confirm("Are you sure you want to remove this item from the package?")
    ) {
      return;
    }

    setRemovingItemId(itemUuid);
    try {
      const success = await removeProductFromPackage(pkg.uuid, itemUuid);
      if (success) {
        alert("Item removed successfully!");
        // Invalidate the package query to refetch updated data
        queryClient.invalidateQueries({ queryKey: ["package", id] });
      } else {
        alert("Failed to remove item. Please try again.");
      }
    } catch (error) {
      console.error("Error removing item:", error);
      alert("An error occurred while removing the item.");
    } finally {
      setRemovingItemId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="p-12 text-center text-gray-500">
        Loading package details...
      </div>
    );
  }

  if (isError || !pkg) {
    return (
      <div className="p-12 text-center text-gray-500">Package not found.</div>
    );
  }

  return (
    <div className="w-full bg-gray-100">
      <div className="container">
        <CategoryCarousel categories={[]} />
      </div>

      {/* <div className="px-12 mt-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">
                  <HomeIcon width={24} height={24} className="text-[#349EFF]" />
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <ArrowRight color="#6E7E8C" />
            <BreadcrumbItem>
              <BreadcrumbLink
                asChild
                className="text-[#349EFF] text-[14px] font-medium"
              >
                <Link href="/packages">My Packages</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <ArrowRight color="#6E7E8C" />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-[#596773] font-medium text-[14px]">
                Edit Package
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div> */}

      <div className="flex flex-col w-full px-24 py-12">
        <div className="flex mb-4 items-center w-full justify-between">
          <h2 className="font-semibold text-[24px]">Edit My Package Items</h2>
          <CustomButton
            className="cursor-pointer mt-4"
            onClick={() => router.push(`/packages/${pkg.uuid}/add-items`)}
          >
            <CirclePlus />
            Add Items
          </CustomButton>
        </div>

        <Card className="border-none w-full bg-[#F8FAFC] shadow-none">
          <CardHeader>
            <CardTitle className="text-[22px] font-bold text-[#01080E]">
              {pkg.name}{" "}
              <span className="text-[16px] font-normal text-[#596773]">
                ({pkg.items.length} items)
              </span>
            </CardTitle>
            <Separator className="bg-gray-300 " />
          </CardHeader>

          <CardContent className="space-y-3">
            {pkg.items.map((item, index) => (
              <div key={item.uuid}>
                <div className="flex items-center mb-3 justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center">
                      <Image
                        src="/logo.png"
                        alt={item.product_name}
                        width={80}
                        height={80}
                      />
                    </div>
                    <div>
                      <p className="text-[#01080E] text-[18px] font-medium">
                        {item.product_name}
                      </p>
                      <p className="text-[18px] text-[#596773] font-medium">
                        Quantity: {item.qty}
                      </p>

                      <Button
                        variant="outline"
                        className="mt-4 h-auto! bg-transparent hover:bg-gray-100 cursor-pointer transition-all ease-in duration-300 text-[#6E7E8C] border-[#C8D1DA] shadow-none p-2"
                        onClick={() => handleRemove(item.uuid)}
                        disabled={removingItemId === item.uuid}
                      >
                        <TrashIcon color="#6E7E8C" size={20} />
                        {removingItemId === item.uuid
                          ? "Removing..."
                          : "Remove"}
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 items-end">
                    <p className="text-[22px] font-bold text-[#01080E]">
                      {item.price * item.qty}{" "}
                      <span className="text-[#596773] font-normal text-[14px]">
                        $
                      </span>
                    </p>

                    <div className="flex items-center gap-2 mt-4">
                      <p className="text-[#596773] text-[16px]">Qty</p>
                      <p className="text-[#01080E] text-[16px] font-medium">
                        {item.qty}
                      </p>
                    </div>
                  </div>
                </div>
                {index !== pkg.items.length - 1 && (
                  <Separator className="bg-gray-200" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Back button */}
        <div className="flex justify-end mt-6">
          <CustomButton
            className="w-48"
            onClick={() => router.push("/packages")}
          >
            Back to Packages
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

export default PackageEdit;
