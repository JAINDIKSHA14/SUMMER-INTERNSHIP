import { useState } from "react";
import hotelService from "../services/hotelService";
import HotelCard from "../components/HotelCard";

function SearchHotels() {
    const [searchTerm, setSearchTerm] = useState("");
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async () => {
        if (!searchTerm.trim()) return;

        setLoading(true);
        setError("");

        try {
            const response = await hotelService.searchHotels(searchTerm);

            
            setHotels(response);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch hotels.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Search Hotels</h2>

            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Enter hotel name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        padding: "10px",
                        width: "300px",
                        marginRight: "10px",
                    }}
                />

                <button onClick={handleSearch}>
                    Search
                </button>
            </div>

            {loading && <p>Loading...</p>}

            {error && <p>{error}</p>}

            

            <div>
                {hotels.map((hotel) => (
                    <HotelCard
                        key={hotel.id}
                        hotel={hotel}
                    />
                ))}
            </div>
        </div>
    );
}

export default SearchHotels;