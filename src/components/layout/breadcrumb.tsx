"use client";

import Link from "next/link";
import HomeIcon from "@/src/components/icons/home";
import ArrowRight from "@/src/components/icons/arrow-right";

import {
  Breadcrumb as BreadCrumbDiv,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";

// import { usePathname } from "next/navigation";
// import { useEffect } from "react";
// import { resolveBreadcrumbs } from "../shared/breadcrumb-mapping";
import { useBreadcrumbStore } from "@/src/store/breadcrumb-store";

export default function Breadcrumb() {
  // const pathname = usePathname();
  const crumbs = useBreadcrumbStore((s) => s.crumbs);

  if (!crumbs.length) return null;

  return (
    <div className="w-[85vw] mx-auto py-2">
      <BreadCrumbDiv>
        <BreadcrumbList>
          {/* Home icon */}
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">
                <HomeIcon width={24} height={24} className="text-[#349EFF]" />
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          {/* Loop through crumbs */}
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;

            return (
              <div key={crumb.href} className="flex items-center">
                <ArrowRight color="#6E7E8C" className="mx-2" />

                <BreadcrumbItem>
                  {/* If last → normal text (BreadcrumbPage style) */}
                  {!isLast ? (
                    <BreadcrumbLink
                      asChild
                      className="text-[#349EFF] text-[14px] font-medium"
                    >
                      <Link href={crumb.href}>{crumb.label}</Link>
                    </BreadcrumbLink>
                  ) : (
                    <span className="text-[#596773] font-medium text-[14px]">
                      {crumb.label}
                    </span>
                  )}
                </BreadcrumbItem>
              </div>
            );
          })}
        </BreadcrumbList>
      </BreadCrumbDiv>
    </div>
  );
}
