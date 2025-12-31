import { create } from "zustand";

export interface Crumb {
    label: string;
    href: string;
}

interface BreadcrumbState {
    crumbs: Crumb[];
    setCrumbs: (newCrumbs: Crumb[]) => void;
    addCrumb: (crumb: Crumb) => void;
    clear: () => void;
}

export const useBreadcrumbStore = create<BreadcrumbState>((set) => ({
    crumbs: [],
    setCrumbs: (newCrumbs) => set({ crumbs: newCrumbs }),
    addCrumb: (crumb) =>
        set((state) => ({
            crumbs: [...state.crumbs.filter((c) => c.href !== crumb.href), crumb],
        })),
    clear: () => set({ crumbs: [] }),
}));
