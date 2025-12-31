// Category Types

export interface MediaObj {
    id: number;
    uuid: string;
    file: string;
    file_url: string;
    type: string;
    alt_text: string | null;
    product: number | null;
    category: number | null;
    is_deleted: boolean;
    created_at: string;
    updated_at: string;
}
export interface Category {
    id: number;
    uuid: string;
    name: string;
    slug: string;
    description: string;
    is_special: boolean;
    show_on_homepage: boolean;
    parent: number | null;
    subcategories: Category[];
    image_url: string;
    is_deleted: boolean;
    created_at: string;
    updated_at: string;
}

export interface CategoriesResponse {
    status: boolean;
    data: Category[];
}

export interface CategoryResponse {
    status: boolean;
    data: Category;
}

// Frontend-only simplified type for carousel
export interface CategoryDisplay {
    id: number;
    uuid: string;
    name: string;
    slug: string;
}