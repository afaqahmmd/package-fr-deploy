import "server-only";
import { fetchHomepageCategories } from "@/src/lib/api/home";

export async function getCategories() {
    const res = await fetchHomepageCategories();
    return res?.data || [];
}