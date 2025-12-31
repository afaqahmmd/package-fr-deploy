import { Crumb } from "@/src/store/breadcrumb-store";

function isDynamicId(segment: string) {
    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    const numericRegex = /^\d+$/;

    return uuidRegex.test(segment) || numericRegex.test(segment);
}

export function resolveBreadcrumbs(pathname: string, searchParams?: string): Crumb[] {
    const segments = pathname.split("/").filter(Boolean);
    const crumbs: Crumb[] = [];

    let currentPath = "";

    // Parse query parameters if provided
    const params = searchParams ? new URLSearchParams(searchParams) : null;
    const packageName = params?.get('name');

    for (const segment of segments) {
        currentPath += `/${segment}`;

        // Handle dynamic ids
        if (isDynamicId(segment)) {
            // Use package name from query params if available, otherwise default to "View"
            crumbs.push({
                label: packageName || "View",
                href: currentPath,
            });
            continue;
        }

        // Handle known static routes
        if (segment === "packages") {
            crumbs.push({
                label: "My Packages",
                href: "/packages",
            });
            continue;
        }

        if (segment === "products") {
            crumbs.push({
                label: "Products",
                href: "/products",
            });
            continue;
        }

        if (segment === "create") {
            crumbs.push({
                label: "Add Package",
                href: currentPath,
            });
            continue;
        }

        if (segment.startsWith("edit")) {
            crumbs.push({
                label: "Edit",
                href: currentPath,
            });
            continue;
        }
    }

    return crumbs;
}
