import { use } from "react";
import { getCategories } from "@/src/lib/data/categories";
import { Category } from "@/src/types/category";

export default function CategoriesProvider({
  children,
}: {
  children: (categories: Category[]) => React.ReactNode;
}) {
  // React 19: Suspends until categories load
  const categories = use(getCategories());

  return <>{children(categories)}</>;
}
