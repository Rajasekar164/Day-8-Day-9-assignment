import type { Hotel } from "../types/Hotel";

interface HotelCardProps {
    hotel: Hotel;
}

function HotelCard({ hotel }: HotelCardProps) {
    return (
        <article className="hotel-card">
            <div className="hotel-image">
                <img src={hotel.image} alt={hotel.name} />

                {!hotel.isAvailable && (
                    <span className="sold-out">Sold Out</span>
                )}
            </div>

            <div className="hotel-details">
                <div className="hotel-heading">
                    <h3>{hotel.name}</h3>
                    <span>★ {hotel.rating}</span>
                </div>

                <p className="location">📍 {hotel.location}</p>

                {hotel.discount && (
                    <span className="discount">
                        {hotel.discount}% OFF
                    </span>
                )}

                <div className="hotel-footer">
                    <div>
                        <strong>₹{hotel.price.toLocaleString("en-IN")}</strong>
                        <small> / night</small>
                    </div>

                    <button disabled={!hotel.isAvailable}>
                        {hotel.isAvailable ? "Book Now" : "Unavailable"}
                    </button>
                </div>
            </div>
        </article>
    );
}

export default HotelCard;