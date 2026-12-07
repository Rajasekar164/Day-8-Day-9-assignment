export interface Hotel {
    id: number;
    name: string;
    location: string;
    price: number;
    rating: number;
    discount?: number;
    isAvailable: boolean;
    image: string;
}