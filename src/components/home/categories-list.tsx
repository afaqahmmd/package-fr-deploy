"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Category } from "@/src/types/category";

export function CategoriesList({ categories }: { categories: Category[] }) {
  const router = useRouter();

  const handleCategoryClick = (cat: Category) => {
    // router.push(`/products?category=${cat.slug}`);
    router.push(`/products?categoryId=${cat.uuid}`);
  };

  return (
    <section className="w-full py-10">
      {/* <h2 className="text-2xl font-bold mb-6 text-gray-900">Categories</h2> */}

      <div
        className="grid grid-cols-4 
  sm:grid-cols-6 
  lg:grid-cols-8 gap-y-6 gap-x-4"
      >
        {Array.isArray(categories) && categories.map((cat) => (
          <div
            key={cat.id}
            // onClick={() => router.push(cat.href)}
            onClick={() => handleCategoryClick(cat)}
            className="flex flex-col items-center cursor-pointer group w-[100px] sm:w-[100px] transition-transform hover:scale-105"
          >
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-[#00C48A14] shadow-sm group-hover:shadow-md">
              <Image
                src={cat.image_url || "/logo.png"}
                // src={"/logo.png"}
                alt={cat.name}
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <p className="text-sm sm:text-base mt-2 text-gray-800 font-medium text-center">
              {cat.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
