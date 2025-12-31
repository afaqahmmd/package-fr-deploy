export interface Category {
    id: number;
    uuid: string;
    name: string;
    slug: string;
}

// Category object in product responses
export interface ProductCategory {
    id: number;
    uuid: string;
    name: string;
}

export interface Supplier {
    id: number;
    uuid: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    stock?: number;
    tags?: string[];
}

export interface Highlight {
    id: number;
    uuid: string;
    description: string;
    created_at: string;
    updated_at: string;
}

export interface Unit {
    id: number;
    quantity: number;
    unit_type: string;
    unit_description: string;
    created_at: string;
    updated_at: string;
}

export interface StoreInfo {
    id: number;
    uuid: string;
    type: string;
    stock: number;
    tags: string[] | string;
}

export interface MediaFile {
    id: number;
    uuid: string;
    file: string;
    file_url: string;
    type: "image" | "video" | string; // if unsure, keep string union
    product: number;
    category: number;
    is_deleted: boolean;
    created_at: string;
    updated_at: string;
}

export interface BestSellerProduct {
    id: number;
    uuid: string;
    name: string;
    description: string;
    category: ProductCategory;
    product_type: string;
    package_type?: string;
    shelf_life_value?: number;
    shelf_life_unit?: string;
    is_organic?: boolean;
    status: string;
    visibility: string;
    charge_tax: boolean;
    is_physical: boolean;
    weight: string;
    weight_unit: string;
    shipping_package: string | null;
    tags: string[];
    suppliers: PublicListingSupplier[];
    seo: PublicListingSEO;
    images: PublicListingImage[];
    created_at: string;
    updated_at: string;
}

export interface specialOffers {
    uuid: string;
    title: string;
    description: string;
    media_file: MediaFile;
}

export interface BestSellerApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    status: boolean;
    data: BestSellerProduct[];
  };
}


export interface ProductDetailsApiResponse {

    status: boolean;
    data: BestSellerProduct;

}

export interface SpecialOffersApiResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        status: boolean;
        data: specialOffers[];
    };
}

export interface BestSellerQueryParams {
    page?: number;
    availability?: "in_stock" | "out_of_stock";
    price_min?: number;
    price_max?: number;
    sort?: string;
}

// Types for the new public-listing endpoint
export interface PublicListingSupplier {
    id: number;
    uuid: string;
    vendor: number;
    price: string;
    compare_at_price: string;
    cost_price: string | null;
    sku: string;
    barcode: string | null;
    quantity: number;
    is_tracked: boolean;
    continue_selling_when_out_of_stock: boolean;
    is_default: boolean;
}

export interface PublicListingSEO {
    page_title: string;
    meta_description: string;
    url_handle: string;
}

export interface PublicListingImage {
    id: number;
    uuid: string;
    image_url: string;
}

export interface PublicListingProduct {
    id: number;
    uuid: string;
    name: string;
    description: string;
    category: ProductCategory;
    product_type: string;
    package_type?: string;
    shelf_life_value?: number;
    shelf_life_unit?: string;
    is_organic?: boolean;
    status: string;
    visibility: string;
    charge_tax: boolean;
    is_physical: boolean;
    weight: string;
    weight_unit: string;
    shipping_package: string | null;
    tags: string[];
    suppliers: PublicListingSupplier[];
    seo: PublicListingSEO;
    images: PublicListingImage[];
    created_at: string;
    updated_at: string;
}

export interface PublicListingApiResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PublicListingProduct[];
}

export interface PublicListingQueryParams {
    availability?: "in_stock" | "out_of_stock";
    categories?: string; // comma-separated category UUIDs
    page?: number;
    price_max?: number;
    price_min?: number;
    sort?: "price" | "-price" | "name" | "-name" | "created" | "-created";
}
