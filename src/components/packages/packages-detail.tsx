"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { CustomButton } from "../shared/gradient-button";
import DirhamSybmol from "../shared/dirham-symbol";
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
import { useQuery } from "@tanstack/react-query";
import { fetchPackageById } from "@/src/lib/api/packages";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/store/auth-store";

const PackageDetailComponent = ({ id }: { id: string }) => {
  const router = useRouter();
  
  const {
    data: pkg,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["package", id],
    queryFn: () => fetchPackageById(id),
    enabled: !!id,
  });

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

  const handleCheckout = () => {
    router.push(`/packages/${id}/checkout?name=${encodeURIComponent(pkg.name)}`);
  };

  const { items } = pkg;
  console.log("items in package :", items);
  const filteredItems = items.filter((item) => item.price > 0);

  const subTotal = filteredItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const delivery = 10;
  const vat = 10;
  const total = subTotal + delivery + vat;

  return (
    <div className="w-full bg-gray-100">
      {/* <div className="container">
        <CategoryCarousel categories={} />
      </div> */}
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
                View Package
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div> */}
      <div className="grid md:grid-cols-5 grid-cols-1 gap-5 px-24 py-12">
        {/* Package Items List */}
        <div className="col-span-3">
          <Card className="border-none bg-[#F8FAFC] shadow-none">
            <CardHeader>
              <CardTitle className="text-[22px] font-bold text-[#01080E]">
                {pkg.name}{" "}
                <span className="text-[16px] font-normal text-[#596773]">
                  ({items.length} items)
                </span>
              </CardTitle>
              <Separator className="bg-gray-300" />
            </CardHeader>
            <CardContent className="space-y-3">
              {filteredItems.map((item, index) => (
                <div key={item.uuid}>
                  <div className="flex items-center mb-3 justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-24 object-contain bg-white rounded-xl flex items-center justify-center">
                        <Image
                          src={item.images[0]}
                          alt={item.product_name}
                          width={80}
                          height={80}
                        />
                      </div>
                      <div>
                        <p className="text-[#01080E] text-[18px] font-medium">
                          {item.product_name}
                        </p>
                        <p className="text-[16px] text-[#596773] font-normal mt-1">
                          Quantity: {item.qty}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 items-end">
                      <p className="text-[22px] font-bold text-[#01080E]">
                        {item.price * item.qty}{" "}
                        {/* <span className="text-[#596773] font-normal text-[14px]">
                          $
                        </span> */}
                        <DirhamSybmol
                          width={14}
                          height={14}
                          className="inline-block"
                          fill="#808080"
                        />
                      </p>
                    </div>
                  </div>
                  {index !== items.length - 1 && (
                    <Separator className="bg-gray-200" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="col-span-2">
          <Card className="border-none bg-[#F8FAFC] shadow-none">
            <CardHeader>
              <CardTitle className="text-[22px] font-bold text-[#01080E]">
                Order Summary
              </CardTitle>
              <Separator className="bg-[#C8D1DA]" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 pb-2">
                <div className="flex items-center justify-between">
                  <p className="text-[#596773] text-[16px]">
                    Sub Total ({items.length} items)
                  </p>
                  <p className="text-[#596773] text-[16px]">
                    {subTotal}{" "}
                    <DirhamSybmol
                      width={14}
                      height={14}
                      className="inline-block"
                      fill="#808080"
                    />
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[#596773] text-[16px]">Delivery Charges</p>
                  <p className="text-[#596773] text-[16px]">
                    {delivery}{" "}
                    <DirhamSybmol
                      width={14}
                      height={14}
                      className="inline-block"
                      fill="#808080"
                    />
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[#596773] text-[16px]">VAT</p>
                  <p className="text-[#596773] text-[16px]">
                    {vat}{" "}
                    <DirhamSybmol
                      width={14}
                      height={14}
                      className="inline-block"
                      fill="#808080"
                    />
                  </p>
                </div>
              </div>

              <Separator className="bg-gray-200" />

              <div className="flex items-center justify-between mt-4">
                <p className="text-[#01080E] font-medium text-[16px]">
                  Total (VAT included)
                </p>
                <p className="text-[#01080E] text-[20px] font-bold">
                  {total}{" "}
                  <DirhamSybmol
                    width={14}
                    height={14}
                    className="inline-block"
                    fill="#808080"
                  />
                </p>
              </div>

              <CustomButton 
                className="w-full mt-6 cursor-pointer"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </CustomButton>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PackageDetailComponent;
