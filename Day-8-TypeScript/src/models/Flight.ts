export interface Flight {
    airline: string;
    from: string;
    price: number;
    stops: number;
    refundable?: boolean;
}