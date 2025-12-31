"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useBreadcrumbStore } from "@/src/store/breadcrumb-store";
import { resolveBreadcrumbs } from "../shared/breadcrumb-mapping";

export function useBreadcrumbs() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const setCrumbs = useBreadcrumbStore((s) => s.setCrumbs);

    useEffect(() => {
        if (!pathname) return;

        // Exclude payment response routes from breadcrumbs
        if (pathname.startsWith("/payments/")) {
            setCrumbs([]);
            return;
        }

        const resolvedCrumbs = resolveBreadcrumbs(pathname, searchParams.toString());

        if (resolvedCrumbs.length > 0) {
            setCrumbs(resolvedCrumbs);
            return;
        }

        const parts = pathname.split("/").filter(Boolean);


        const crumbs = parts.map((part, i) => {
            const href = "/" + parts.slice(0, i + 1).join("/");
            const label = part
                .replace(/-/g, " ")
                .replace(/\b\w/g, (l) => l.toUpperCase());

            return { label, href };
        });

        setCrumbs(crumbs);
    }, [pathname, searchParams, setCrumbs]);
}
