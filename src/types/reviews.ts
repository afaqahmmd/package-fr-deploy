export interface Review {
    uuid: string,
    first_name: string,
    last_name: string,
    order: string,
    order_id: string,
    reviews: string,
    rating: number,
    created_at: string,
    updated_at: string
}

export interface ReviewsApiResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        data: Review[];
        status: boolean;
    };
}