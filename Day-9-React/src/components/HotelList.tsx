import type { Hotel } from "../types/Hotel";
import HotelCard from "./HotelCard";

interface HotelListProps {
    hotels: Hotel[];
}

function HotelList({ hotels }: HotelListProps) {

    if (hotels.length === 0) {
        return <h2 className="empty">No Hotels Found</h2>;
    }

    return (
        <div className="hotel-list">
            {hotels.map((hotel) => (
                <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                />
            ))}
        </div>
    );
}

export default HotelList;