"use client";

import { useEffect, useState, useCallback } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FilterSidebar } from "./filter-sidebar";
import { ProductListCard } from "./product-list-card";
import { Pagination } from "./pagination";
import { ProductGridCard } from "./product-grid-card";
import { usePackageStore } from "@/src/store/packages-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProductToPackage } from "@/src/lib/api/packages";
import Link from "next/link";
import { CustomButton } from "../shared/gradient-button";
import { useSearchParams } from "next/navigation";
import { BestSellerProduct } from "@/src/types/products";
import {
  fetchBestSellerProducts,
  fetchOrganicProducts,
  fetchPopularProducts,
  fetchPublicListingProducts,
} from "@/src/lib/api/products";
import { fetchCategories } from "@/src/lib/api/home";
import type { PublicListingQueryParams } from "@/src/types/products";
import type { Category } from "@/src/types/category";
import { QuantitySelectorModal } from "../modals/quantity-selector-modal";
import { toast } from "react-toastify";
// Fallback categories if API fails
const FALLBACK_CATEGORIES = [
  {
    id: "vegetables",
    name: "Vegetables",
    count: 165,
    subcategories: [
      { id: "potatoes", name: "Potatoes", count: 45 },
      { id: "beets", name: "Beets", count: 30 },
      { id: "carrots", name: "Carrots", count: 25 },
      { id: "tomatoes", name: "Tomatoes", count: 35 },
      { id: "peppers", name: "Peppers", count: 30 },
    ],
  },
  {
    id: "fruit",
    name: "Fruit",
    count: 89,
    subcategories: [
      { id: "kiwi", name: "Kiwi", count: 45 },
      { id: "apple", name: "Apple", count: 30 },
      { id: "orange", name: "Orange", count: 25 },
      { id: "strawberry", name: "Strawberry", count: 35 },
      { id: "watermelon", name: "Watermelon", count: 30 },
    ],
  },
  {
    id: "grain",
    name: "Grain",
    count: 56,
    subcategories: [
      { id: "rice", name: "Rice", count: 45 },
      { id: "wheat", name: "Wheat", count: 30 },
      { id: "oats", name: "Oats", count: 25 },
      { id: "barley", name: "Barley", count: 35 },
      { id: "corn", name: "Corn", count: 30 },
    ],
  },
  {
    id: "dairy",
    name: "Dairy",
    count: 124,
    subcategories: [
      { id: "kiwi", name: "Kiwi", count: 45 },
      { id: "apple", name: "Apple", count: 30 },
      { id: "orange", name: "Orange", count: 25 },
      { id: "strawberry", name: "Strawberry", count: 35 },
      { id: "watermelon", name: "Watermelon", count: 30 },
    ],
  },
  {
    id: "protein",
    name: "Protein",
    count: 78,
    subcategories: [
      { id: "kiwi", name: "Kiwi", count: 45 },
      { id: "apple", name: "Apple", count: 30 },
      { id: "orange", name: "Orange", count: 25 },
      { id: "strawberry", name: "Strawberry", count: 35 },
      { id: "watermelon", name: "Watermelon", count: 30 },
    ],
  },
  {
    id: "snacks",
    name: "Snacks",
    count: 145,
    subcategories: [
      { id: "kiwi", name: "Kiwi", count: 45 },
      { id: "apple", name: "Apple", count: 30 },
      { id: "orange", name: "Orange", count: 25 },
      { id: "strawberry", name: "Strawberry", count: 35 },
      { id: "watermelon", name: "Watermelon", count: 30 },
    ],
  },
  {
    id: "herbs",
    name: "Herbs",
    count: 42,
    subcategories: [
      { id: "kiwi", name: "Kiwi", count: 45 },
      { id: "apple", name: "Apple", count: 30 },
      { id: "orange", name: "Orange", count: 25 },
      { id: "strawberry", name: "Strawberry", count: 35 },
      { id: "watermelon", name: "Watermelon", count: 30 },
    ],
  },
  {
    id: "legumes",
    name: "Legumes",
    count: 67,
    subcategories: [
      { id: "kiwi", name: "Kiwi", count: 45 },
      { id: "apple", name: "Apple", count: 30 },
      { id: "orange", name: "Orange", count: 25 },
      { id: "strawberry", name: "Strawberry", count: 35 },
      { id: "watermelon", name: "Watermelon", count: 30 },
    ],
  },
  { id: "nuts", name: "Nuts", count: 54 },
  { id: "seafood", name: "Seafood", count: 38 },
  { id: "drink", name: "Drink", count: 92 },
];

// Convert API Category to filter sidebar format
function transformCategories(apiCategories: Category[]): Array<{
  id: string;
  name: string;
  count?: number;
  subcategories?: Array<{ id: string; name: string; count?: number }>;
}> {
  return apiCategories.map((cat) => ({
    id: cat.uuid,
    name: cat.name,
    subcategories:
      cat.subcategories?.map((sub) => ({
        id: sub.uuid,
        name: sub.name,
      })) || [],
  }));
}

// Dynamic sizes will be calculated from product data

// Dynamic shelf life options will be calculated from product data

const ITEMS_PER_PAGE = 8;

export default function ProductListing({
  mode = "cart",
  packageId,
  categoryId,
}: {
  mode: "cart" | "package" | "edit-package";
  packageId?: string;
  categoryId?: string | null;
}) {
  const searchParams = useSearchParams();
  // const router = useRouter();
  const categoryIdFromParams = searchParams.get("categoryId");
  const categoryFromParams = searchParams.get("category");

  // Use prop categoryId if provided, otherwise use searchParams
  const activeCategoryId = categoryId || categoryIdFromParams;
  const activeCategory = categoryFromParams;

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("default");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedWeights, setSelectedWeights] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [debouncedPriceRange, setDebouncedPriceRange] = useState<
    [number, number]
  >([0, 1000]);
  const [rating, setRating] = useState(3);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedShelfLife, setSelectedShelfLife] = useState<string[]>([]);
  const [selectedOffers, setSelectedOffers] = useState<string[]>([]);
  const [selectedPackages, setSelectedPackages] = useState<string[]>([]);
  const [quantityModalOpen, setQuantityModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] =
    useState<BestSellerProduct | null>(null);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>(
    []
  );
  const [categories, setCategories] = useState<
    ReturnType<typeof transformCategories>
  >([]);

  const addItemToPackage = usePackageStore((state) => state.addItemToPackage);
  const queryClient = useQueryClient();

  const addProductMutation = useMutation({
    mutationFn: ({
      packageId,
      productUuid,
      qty,
    }: {
      packageId: string;
      productUuid: string;
      qty: number;
    }) => addProductToPackage(packageId, { product_uuid: productUuid, qty }),
    onSuccess: (_, variables) => {
      // Invalidate package details and packages list
      queryClient.invalidateQueries({
        queryKey: ["package", variables.packageId],
      });
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      toast.success("Product added to package successfully!");
    },
    onError: (error) => {
      console.error("Failed to add product:", error);
      toast.error("Failed to add product. Please try again.");
    },
  });


  const handleAddItem = (product: BestSellerProduct, quantity: number = 1) => {
    if (mode === "edit-package" && packageId) {
      console.log("adding item to package with packageid:", packageId, product);
      // Add the product directly to the package via API
      // Convert product ID to UUID string for the API
      addProductMutation.mutate({
        packageId,
        productUuid: product.uuid,
        qty: quantity,
      });
    } else if (mode === "package") {
      // Convert BestSellerProduct to the simplified Product type for the store
      const defaultSupplier = product.suppliers?.[0];
      const price = defaultSupplier ? parseFloat(defaultSupplier.price) : 0;

      const simplifiedProduct = {
        id: product.uuid,
        name: product.name,
        price: price,
        image: product.images?.[0]?.image_url || "/logo.png",
      };
      // Add to store for new package creation
      console.log(
        "mode package -  adding item to package store:",
        simplifiedProduct
      );
      // Add the specified quantity
      for (let i = 0; i < quantity; i++) {
        addItemToPackage(packageId || "new", simplifiedProduct);
      }
      // addItemToPackage(packageId || "new", simplifiedProduct);
    } else {
      console.log("Add to cart:", product);
    }
  };
  const [products, setProducts] = useState<BestSellerProduct[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Calculate dynamic availability counts from products
  const getAvailabilityCounts = () => {
    const inStockCount = products.filter((product) => {
      const defaultSupplier = product.suppliers?.[0];
      return defaultSupplier && defaultSupplier.quantity > 0;
    }).length;

    const outOfStockCount = products.filter((product) => {
      const defaultSupplier = product.suppliers?.[0];
      return !defaultSupplier || defaultSupplier.quantity === 0;
    }).length;

    return {
      instock: inStockCount,
      outofstock: outOfStockCount,
    };
  };

  // Calculate dynamic shelf life options from products
  const getShelfLifeOptions = () => {
    const shelfLifeMap = new Map<string, number>();
    
    products.forEach((product) => {
      if (product.shelf_life_value && product.shelf_life_unit) {
        const key = `${product.shelf_life_value}-${product.shelf_life_unit}`;
        shelfLifeMap.set(key, (shelfLifeMap.get(key) || 0) + 1);
      }
    });

    return Array.from(shelfLifeMap.entries()).map(([id, count]) => {
      const [value, unit] = id.split('-');
      return {
        id,
        label: `${value} ${unit}`,
        count,
      };
    }).sort((a, b) => {
      const aVal = parseInt(a.id.split('-')[0]);
      const bVal = parseInt(b.id.split('-')[0]);
      return aVal - bVal;
    });
  };

  // Calculate dynamic weight options from products
  const getWeightOptions = () => {
    const weightMap = new Map<string, number>();
    
    products.forEach((product) => {
      if (product.weight && product.weight_unit) {
        const key = `${product.weight}-${product.weight_unit}`;
        weightMap.set(key, (weightMap.get(key) || 0) + 1);
      }
    });

    return Array.from(weightMap.entries()).map(([id, count]) => {
      const [value, unit] = id.split('-');
      return {
        id,
        label: `${value} ${unit}`,
        count,
      };
    }).sort((a, b) => {
      const aVal = parseFloat(a.id.split('-')[0]);
      const bVal = parseFloat(b.id.split('-')[0]);
      return aVal - bVal;
    });
  };

  // Calculate dynamic package type options from products
  const getPackageTypeOptions = () => {
    const packageTypeMap = new Map<string, number>();
    
    products.forEach((product) => {
      if (product.package_type) {
        packageTypeMap.set(product.package_type, (packageTypeMap.get(product.package_type) || 0) + 1);
      }
    });

    return Array.from(packageTypeMap.entries()).map(([id, count]) => ({
      id,
      label: id.charAt(0).toUpperCase() + id.slice(1),
      count,
    }));
  };

  // Fetch categories on mount
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await fetchCategories();
        if (response && response.data) {
          const transformed = transformCategories(response.data);
          setCategories(transformed);
        } else {
          setCategories(FALLBACK_CATEGORIES);
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
        setCategories(FALLBACK_CATEGORIES);
      }
    };
    loadCategories();
  }, []);

  // Debounce price range changes (wait 500ms after user stops sliding)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedPriceRange(priceRange);
    }, 500);

    return () => clearTimeout(timer);
  }, [priceRange]);

  const handleOpenQuantityModal = (product: BestSellerProduct) => {
    setSelectedProduct(product);
    setQuantityModalOpen(true);
  };

  const handleConfirmQuantity = (quantity: number) => {
    if (selectedProduct) {
      handleAddItem(selectedProduct, quantity);
    }
  };

  // Load products based on filters
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Build query parameters for the public-listing endpoint
      const publicListingParams: PublicListingQueryParams = {
        page: currentPage,
      };

      // Add category filter from URL params
      if (activeCategoryId) {
        publicListingParams.categories = activeCategoryId;
      }

      // Add selected categories filter (from sidebar)
      if (selectedCategories.length > 0) {
        // Append selected categories to the filter
        const categoryFilter = activeCategoryId
          ? `${activeCategoryId},${selectedCategories.join(",")}`
          : selectedCategories.join(",");
        console.log("Applying category filter:", categoryFilter);
        publicListingParams.categories = categoryFilter;
      }

      // Add price range filter (using debounced value)
      if (debouncedPriceRange[0] > 0 || debouncedPriceRange[1] < 1000) {
        publicListingParams.price_min = debouncedPriceRange[0];
        publicListingParams.price_max = debouncedPriceRange[1];
      }

      // Add availability filter
      if (selectedAvailability.includes("instock")) {
        publicListingParams.availability = "in_stock";
      } else if (selectedAvailability.includes("outofstock")) {
        publicListingParams.availability = "out_of_stock";
      }

      console.log("Loading products with params:", publicListingParams);

      // Fetch products
      let response;
      if (activeCategory !== null) {
        // For best-sellers, organic-products, popular-products
        // They accept: price_asc, price_desc, name_asc, name_desc, newest, oldest, popular
        let specialSort: string | undefined = undefined;
        if (sortBy !== "default") {
          const specialCategoryMap: Record<string, string> = {
            "price-low": "price_asc",
            "price-high": "price_desc",
            "name-low": "name_asc",
            "name-high": "name_desc",
            rating: "popular", // Use popular for rating on popular-products
            newest: "newest",
          };
          specialSort = specialCategoryMap[sortBy] || "newest";
        }

        // Convert PublicListingQueryParams to BestSellerQueryParams format
        const specialCategoryParams = {
          page: publicListingParams.page,
          availability: publicListingParams.availability,
          price_min: publicListingParams.price_min,
          price_max: publicListingParams.price_max,
          sort: specialSort,
        };

        if (activeCategory === "best-sellers") {
          response = await fetchBestSellerProducts(specialCategoryParams);
        } else if (activeCategory === "organic-products") {
          response = await fetchOrganicProducts(specialCategoryParams);
        } else if (activeCategory === "popular-products") {
          response = await fetchPopularProducts(specialCategoryParams);
        }
      } else {
        console.log("FETCHING FROM PUBLIC LISTING ENDPOINT");
        // For public-listing endpoint: price | -price | name | -name | created | -created
        if (sortBy !== "default") {
          const publicListingMap: Record<
            string,
            PublicListingQueryParams["sort"]
          > = {
            "price-low": "price",
            "price-high": "-price",
            "name-low": "name",
            "name-high": "-name",
            newest: "-created",
            rating: "-created",
          };
          publicListingParams.sort = publicListingMap[sortBy];
        }
        // Use the new public-listing endpoint for category browsing
        response = await fetchPublicListingProducts(publicListingParams);
      }

      if (response && response.results.status) {
        console.log("Fetched products:", response.results.data);
        let filteredProducts = response.results.data;

        // Apply client-side filters for shelf life
        if (selectedShelfLife.length > 0) {
          filteredProducts = filteredProducts.filter((product) => {
            if (!product.shelf_life_value || !product.shelf_life_unit) return false;
            const productShelfLife = `${product.shelf_life_value}-${product.shelf_life_unit}`;
            return selectedShelfLife.includes(productShelfLife);
          });
        }

        // Apply client-side filters for weight
        if (selectedWeights.length > 0) {
          filteredProducts = filteredProducts.filter((product) => {
            if (!product.weight || !product.weight_unit) return false;
            const productWeight = `${product.weight}-${product.weight_unit}`;
            return selectedWeights.includes(productWeight);
          });
        }

        // Apply client-side filters for package type
        if (selectedPackages.length > 0) {
          filteredProducts = filteredProducts.filter((product) => {
            return product.package_type && selectedPackages.includes(product.package_type);
          });
        }

        setProducts(filteredProducts);
        setTotalCount(filteredProducts.length);
      } else {
        setError("Failed to load products");
        setProducts([]);
        setTotalCount(0);
      }
    } catch (err) {
      console.error("Error loading products:", err);
      setError("An error occurred while loading products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [
    activeCategoryId,
    activeCategory,
    currentPage,
    debouncedPriceRange,
    selectedAvailability,
    selectedCategories,
    sortBy,
    selectedShelfLife,
    selectedWeights,
    selectedPackages,
  ]);

  // Load products when filters change
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Reset to page 1 when filters change
  useEffect(() => {
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    categoryId,
    debouncedPriceRange,
    selectedAvailability,
    selectedCategories,
    sortBy,
    selectedWeights,
    selectedShelfLife,
    selectedOffers,
    selectedPackages,
  ]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !products) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {error || "Product not found"}
          </h2>

          <Link
            href="/products"
            className="text-teal-600 hover:text-teal-700 font-semibold"
          >
            Browse all products
          </Link>
        </div>
      </div>
    );
  }

  const handleCategoryChange = (categoryId: string) => {
    console.log("Category filter changed:", categoryId);
    setSelectedCategories((prev) => {
      const updated = prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId];
      console.log("Selected categories:", updated);
      return updated;
    });
  };

  const handleWeightChange = (weightId: string) => {
    setSelectedWeights((prev) =>
      prev.includes(weightId)
        ? prev.filter((id) => id !== weightId)
        : [...prev, weightId]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedWeights([]);
    setPriceRange([0, 1000]);
    setDebouncedPriceRange([0, 1000]);
    setRating(0);
    setSelectedShelfLife([]);
    setSelectedOffers([]);
    setSelectedPackages([]);
    setSelectedAvailability([]);
    setSortBy("default");
    setCurrentPage(1);
  };

  const toggleFilter = (
    value: string,
    filterArray: string[],
    setter: (value: string[]) => void
  ) => {
    if (filterArray.includes(value)) {
      setter(filterArray.filter((v) => v !== value));
    } else {
      setter([...filterArray, value]);
    }
  };

  // Get the title for the page based on category type
  const getPageTitle = () => {
    if (activeCategory === "best-sellers") return "Best Sellers";
    if (activeCategory === "organic-products") return "Organic Products";
    if (activeCategory === "popular-products") return "Popular Products";
    return products[0]?.category?.name ?? "All Products";
  };

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = products;
  console.log("Paginated Products:", paginatedProducts);

  // const toggleFilter = (
  //   value: string,
  //   filterArray: string[],
  //   setter: (value: string[]) => void,
  //   filterType: string
  // ) => {
  //   let updated = [];

  //   if (filterArray.includes(value)) {
  //     updated = filterArray.filter((v) => v !== value);
  //   } else {
  //     updated = [...filterArray, value];
  //   }

  //   setter(updated);

  //   // update master filter list
  //   setAppliedFilters((prev) => {
  //     const others = prev.filter((f) => f.type !== filterType);
  //     if (updated.length === 0) return others;

  //     return [...others, { type: filterType, values: updated }];
  //   });

  //   console.log("Applied Filters → ", appliedFilters);
  // };

  return (
    <div className="min-h-screen bg-background">
      <div className="w-[85vw] mx-auto py-4 sm:py-6">
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
          {/* Sidebar - Hidden on mobile, 20% width on desktop */}
          <div className="hidden lg:block w-full lg:w-[20%] lg:min-w-[250px]">
            <FilterSidebar
              categories={categories}
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              sizes={getWeightOptions()}
              selectedSizes={selectedWeights}
              onSizeChange={handleWeightChange}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              minPrice={0}
              maxPrice={1000}
              rating={rating}
              onRatingChange={setRating}
              onClearFilters={handleClearFilters}
              shelfLifeOptions={getShelfLifeOptions()}
              selectedShelfLife={selectedShelfLife}
              selectedOffers={selectedOffers}
              selectedPackages={selectedPackages}
              selectedAvailability={selectedAvailability}
              offersOptions={[
                { id: "discount", label: "Discount", count: 14 },
                { id: "buy1get1", label: "Buy 1 Get 1", count: 8 },
              ]}
              packageOptions={getPackageTypeOptions()}
              availabilityOptions={(() => {
                const counts = getAvailabilityCounts();
                return [
                  { id: "instock", label: "In Stock", count: counts.instock },
                  {
                    id: "outofstock",
                    label: "Out of Stock",
                    count: counts.outofstock,
                  },
                ];
              })()}
              onShelfLifeChange={(v) =>
                toggleFilter(v, selectedShelfLife, setSelectedShelfLife)
              }
              onOffersChange={(v) =>
                toggleFilter(v, selectedOffers, setSelectedOffers)
              }
              onPackageChange={(v) =>
                toggleFilter(v, selectedPackages, setSelectedPackages)
              }
              onAvailabilityChange={(v) =>
                toggleFilter(v, selectedAvailability, setSelectedAvailability)
              }
            />
          </div>

          {/* Main Content - Full width on mobile, 80% on desktop */}
          <div className="w-full lg:flex-1">
            {/* Header */}
            <div className=" rounded-lg  p-3 sm:p-4 mb-4 sm:mb-6">
              <div className="flex flex-row justify-between gap-4">
                {/* Left: Title + Count */}
                <div>
                  <h1 className="text-lg capitalize font-normal">
                    {getPageTitle()}
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {totalCount} Results
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {/* <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                      Sort by:
                    </span> */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-60 h-[42px] bg-white border border-gray-300 rounded-lg shadow-sm flex items-center">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="flex items-center text-gray-700">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M9.15183 5.15834L6.0602 2.06665C6.00186 2.00832 5.92686 1.95833 5.84352 1.925C5.83519 1.925 5.82683 1.92499 5.8185 1.91666C5.75183 1.89166 5.67682 1.875 5.60182 1.875C5.43516 1.875 5.27685 1.94164 5.16018 2.05831L2.06016 5.15834C1.81849 5.4 1.81849 5.8 2.06016 6.04167C2.30182 6.28333 2.70187 6.28333 2.94354 6.04167L4.98516 3.99999V17.5C4.98516 17.8417 5.2685 18.125 5.61016 18.125C5.95183 18.125 6.23516 17.8417 6.23516 17.5V4.00833L8.2685 6.04167C8.3935 6.16667 8.55186 6.22498 8.71019 6.22498C8.86852 6.22498 9.02683 6.16667 9.15183 6.04167C9.3935 5.8 9.3935 5.40834 9.15183 5.15834Z"
                                fill="#01080E"
                              />
                              <path
                                opacity="0.4"
                                d="M17.9409 13.9583C17.6992 13.7167 17.2992 13.7167 17.0575 13.9583L15.0159 16V2.5C15.0159 2.15833 14.7326 1.875 14.3909 1.875C14.0492 1.875 13.7659 2.15833 13.7659 2.5V15.9917L11.7326 13.9583C11.4909 13.7167 11.0909 13.7167 10.8492 13.9583C10.6076 14.2 10.6076 14.6 10.8492 14.8417L13.9409 17.9333C13.9992 17.9917 14.0742 18.0417 14.1575 18.075C14.1659 18.075 14.1742 18.075 14.1826 18.0833C14.2492 18.1083 14.3242 18.125 14.3992 18.125C14.5659 18.125 14.7242 18.0584 14.8409 17.9417L17.9409 14.8417C18.1826 14.5917 18.1826 14.2 17.9409 13.9583Z"
                                fill="#01080E"
                              />
                            </svg>

                            <span className="font-normal ml-1">Sort By</span>
                          </span>
                          <SelectValue placeholder="Default" />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-400 shadow-md">
                        <SelectItem value="default">Default</SelectItem>
                        <SelectItem value="price-low">
                          Price: Low to High
                        </SelectItem>
                        <SelectItem value="price-high">
                          Price: High to Low
                        </SelectItem>
                        <SelectItem value="rating">Rating</SelectItem>
                        <SelectItem value="newest">Newest</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-1 p-1">
                    {/* List View */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`h-9 w-9 text-gray-700 ${
                        viewMode === "list"
                          ? "border border-teal-500 bg-white text-teal-600"
                          : "text-gray-700 border-gray-300 border"
                      }`}
                      onClick={() => setViewMode("list")}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          opacity="0.4"
                          d="M19.9 13.5H4.1C2.6 13.5 2 14.14 2 15.73V19.77C2 21.36 2.6 22 4.1 22H19.9C21.4 22 22 21.36 22 19.77V15.73C22 14.14 21.4 13.5 19.9 13.5Z"
                          fill={
                            viewMode === "list"
                              ? "url(#paint0_linear_3249_17724)"
                              : "#9CA3AF"
                          }
                        />
                        <path
                          d="M19.9 2H4.1C2.6 2 2 2.64 2 4.23V8.27C2 9.86 2.6 10.5 4.1 10.5H19.9C21.4 10.5 22 9.86 22 8.27V4.23C22 2.64 21.4 2 19.9 2Z"
                          fill={
                            viewMode === "list"
                              ? "url(#paint1_linear_3249_17724)"
                              : "#9CA3AF"
                          }
                        />
                        <defs>
                          <linearGradient
                            id="paint0_linear_3249_17724"
                            x1="2"
                            y1="17.1125"
                            x2="21.9869"
                            y2="17.6681"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#03B4AB" />
                            <stop offset="1" stopColor="#07A4CD" />
                          </linearGradient>
                          <linearGradient
                            id="paint1_linear_3249_17724"
                            x1="2"
                            y1="5.6125"
                            x2="21.9869"
                            y2="6.16813"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#03B4AB" />
                            <stop offset="1" stopColor="#07A4CD" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </Button>

                    {/* Grid View */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`h-9 w-9 ${
                        viewMode === "grid"
                          ? "border border-teal-500 bg-white text-teal-600"
                          : "text-gray-700 border-gray-300 border"
                      }`}
                      onClick={() => setViewMode("grid")}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          opacity="0.4"
                          d="M22 8.52V3.98C22 2.57 21.36 2 19.77 2H15.73C14.14 2 13.5 2.57 13.5 3.98V8.51C13.5 9.93 14.14 10.49 15.73 10.49H19.77C21.36 10.5 22 9.93 22 8.52Z"
                          fill={
                            viewMode === "grid"
                              ? "url(#paint0_linear_3249_14748)"
                              : "#9CA3AF"
                          }
                        />
                        <path
                          d="M22 19.77V15.73C22 14.14 21.36 13.5 19.77 13.5H15.73C14.14 13.5 13.5 14.14 13.5 15.73V19.77C13.5 21.36 14.14 22 15.73 22H19.77C21.36 22 22 21.36 22 19.77Z"
                          fill={
                            viewMode === "grid"
                              ? "url(#paint1_linear_3249_14748)"
                              : "#9CA3AF"
                          }
                        />
                        <path
                          d="M10.5 8.52V3.98C10.5 2.57 9.86 2 8.27 2H4.23C2.64 2 2 2.57 2 3.98V8.51C2 9.93 2.64 10.49 4.23 10.49H8.27C9.86 10.5 10.5 9.93 10.5 8.52Z"
                          fill={
                            viewMode === "grid"
                              ? "url(#paint2_linear_3249_14748)"
                              : "#9CA3AF"
                          }
                        />
                        <path
                          opacity="0.4"
                          d="M10.5 19.77V15.73C10.5 14.14 9.86 13.5 8.27 13.5H4.23C2.64 13.5 2 14.14 2 15.73V19.77C2 21.36 2.64 22 4.23 22H8.27C9.86 22 10.5 21.36 10.5 19.77Z"
                          fill={
                            viewMode === "grid"
                              ? "url(#paint3_linear_3249_14748)"
                              : "#9CA3AF"
                          }
                        />
                        <defs>
                          <linearGradient
                            id="paint0_linear_3249_14748"
                            x1="13.5"
                            y1="5.6083"
                            x2="21.9998"
                            y2="5.70884"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#03B4AB" />
                            <stop offset="1" stopColor="#07A4CD" />
                          </linearGradient>
                          <linearGradient
                            id="paint1_linear_3249_14748"
                            x1="13.5"
                            y1="17.1125"
                            x2="21.9998"
                            y2="17.2129"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#03B4AB" />
                            <stop offset="1" stopColor="#07A4CD" />
                          </linearGradient>
                          <linearGradient
                            id="paint2_linear_3249_14748"
                            x1="2"
                            y1="5.6083"
                            x2="10.4998"
                            y2="5.70884"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#03B4AB" />
                            <stop offset="1" stopColor="#07A4CD" />
                          </linearGradient>
                          <linearGradient
                            id="paint3_linear_3249_14748"
                            x1="2"
                            y1="17.1125"
                            x2="10.4998"
                            y2="17.2129"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#03B4AB" />
                            <stop offset="1" stopColor="#07A4CD" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Add this before the final closing </div> */}
            <QuantitySelectorModal
              isOpen={quantityModalOpen}
              onClose={() => setQuantityModalOpen(false)}
              onConfirm={handleConfirmQuantity}
              productName={selectedProduct?.name || ""}
              productImage={
                selectedProduct?.images?.[0]?.image_url || "/logo.png"
              }
              maxStock={selectedProduct?.suppliers?.[0]?.quantity || 100}
            />

            {/* Products */}
            {viewMode === "list" ? (
              <div className="space-y-3 sm:space-y-4">
                {paginatedProducts.map((product) => (
                  <ProductListCard
                    mode={mode}
                    key={product.uuid}
                    product={product}
                    onAddToCart={() =>
                      mode === "package" || mode === "edit-package"
                        ? handleOpenQuantityModal(product)
                        : handleAddItem(product, 1)
                    }
                    onAddToWishlist={(product) =>
                      console.log("Add to wishlist:", product)
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {paginatedProducts.map((product) => (
                  <ProductGridCard
                    key={product.uuid}
                    product={product}
                    onAddToCart={() =>
                      mode === "package" || mode === "edit-package"
                        ? handleOpenQuantityModal(product)
                        : handleAddItem(product, 1)
                    }
                    onAddToWishlist={(product) =>
                      console.log("Add to wishlist:", product)
                    }
                    mode={mode}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 sm:mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
            {mode === "package" && (
              <div className="flex items-center mt-4 gap-4 justify-center lg:justify-end w-full py-4">
                <Button
                  variant={"outline"}
                  className="sm:px-14 px-5 py-[23px] rounded-xl self-end border-gray-400"
                  asChild
                >
                  <Link href="/packages">
                    <p>Cancel</p>
                  </Link>
                </Button>
                <CustomButton className="sm:px-14 px-5 self-end" asChild>
                  <Link href="/packages/create/step-2">
                    <p>Next</p>
                    <ArrowRight />
                  </Link>
                </CustomButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
