"use client";

import ProductDetail from "@/src/components/product-details/product-details";
import { RelatedProducts } from "@/src/components/product-details/related-products";
import { BestSellerProduct } from "@/src/types/products";
import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { useEffect } from "react";
import { fetchProductByUUID } from "@/src/lib/api/products";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;

  const [product, setProduct] = useState<BestSellerProduct>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!productId) return;

      try {
        setLoading(true);
        setError(null);
        const data = await fetchProductByUUID(productId);
        console.log("DATA", data);

        if (data) {
          setProduct(data.data);
        } else {
          setError("Product not found");
        }
      } catch (err) {
        console.error("Error loading product:", err);
        setError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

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

  console.log("PRODUCT", product );

  if (error || !product) {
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

  return (
    <>
      <ProductDetail product={product} />
      <RelatedProducts
        categoryUuid={product.category.uuid}
        currentProductUuid={product.uuid}
      />
    </>
  );
}
