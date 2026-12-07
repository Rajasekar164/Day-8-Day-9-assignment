
import type { Hotel } from "../types/Hotel";

export const hotels: Hotel[] = [
    {
        id: 1,
        name: "Grand Palace",
        location: "Bangalore",
        price: 3500,
        rating: 4.5,
        discount: 10,
        isAvailable: true,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
    },
    {
        id: 2,
        name: "Ocean View Resort",
        location: "Chennai",
        price: 4500,
        rating: 4.8,
        isAvailable: true,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"
    },
    {
        id: 3,
        name: "Mountain Retreat",
        location: "Ooty",
        price: 2800,
        rating: 4.2,
        isAvailable: false,
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800"
    },
    {
        id: 4,
        name: "Royal Residency",
        location: "Coimbatore",
        price: 3200,
        rating: 4.6,
        discount: 15,
        isAvailable: true,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800"
    }
];
