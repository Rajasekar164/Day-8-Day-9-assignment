import type { Hotel } from "./models/Hotel";
import type { Flight } from "./models/Flight";
import type { ApiResponse } from "./types/ApiResponse";

const hotelResponse: ApiResponse<Hotel> = {
    status: 200,
    error: null,
    data: {
        id: 1,
        name: "Grand Palace",
        location: "Bangalore",
        price: 3500,
        rating: 4.5,
        isAvailable: true
    }
};

const flightResponse: ApiResponse<Flight> = {
    status: 200,
    error: null,
    data: {
        airline: "Indigo",
        from: "Chennai",
        price: 5400,
        stops: 2
    }
};

console.log(hotelResponse);
console.log(flightResponse);

const hotels: Hotel[] = [
    {
        id: 1,
        name: "Grand Palace",
        location: "Bangalore",
        price: 3500,
        rating: 4.5,
        isAvailable: true
    },
    {
        id: 2,
        name: "Ocean View",
        location: "Chennai",
        price: 4500,
        rating: 4.8,
        discount: 10,
        isAvailable: true
    }
];

const flights: Flight[] = [
    {
        airline: "Indigo",
        from: "Chennai",
        price: 5400,
        stops: 1
    },
    {
        airline: "Air India",
        from: "Bangalore",
        price: 6200,
        stops: 0,
        refundable: true
    }
];

console.log(hotels);
console.log(flights);