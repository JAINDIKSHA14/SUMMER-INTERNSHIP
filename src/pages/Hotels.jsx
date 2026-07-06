import { useEffect, useState } from "react";
import hotelService from "../services/hotelService";
import HotelCard from "../components/HotelCard";
import "./Hotels.css";

import { useNavigate } from "react-router-dom";

function Hotels() {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const hotelsPerPage = 9;

    const[location,setLocation]=useState("")

    const loadHotels = async () => {
        try {
            setLoading(true);

            const data = await hotelService.filterByLocation(location);

            setHotels(data.data);
        } catch (err) {
            setError("Failed to load hotels.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadHotels();
    }, []);

    const indexOfLastHotel = currentPage * hotelsPerPage;
    const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage;
    const currentHotels = hotels.slice(indexOfFirstHotel, indexOfLastHotel);

    const totalPages = Math.ceil(hotels.length / hotelsPerPage);

    if (loading) {
        return <h2>Loading hotels...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="hotels-container">
            <div className="hotels-header flex fledx-row justify-between items-center m-4 mb-6">
                <h1 className="text-3xl font-bold tracking-wide font-sans text-indigo-800">Hotels</h1>
                <button 
                className="search-btn bg-blue-500 hover:bg-blue-700 hover:border  text-white hover:text-white font-bold py-2 px-4 rounded-lg transition duration-300 
                hover:shadow-lg
                ease-in-out cursor-pointer "
                onClick={() => navigate("/search")}> Search </button>
            </div>

            <div className="search-container flex flex-row justify-center mb-6 py-4 px-6 bg-gray-100 rounded-lg shadow-md align-items-center gap-4">
                <input
                    className="search-input border border-gray-300 rounded-lg py-2 px-4 mb-4 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    type="text"
                    placeholder="Enter location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <button
                    onClick={loadHotels}
                    className="search-btn bg-blue-500 hover:bg-blue-700 hover:border  text-white hover:text-white font-bold py-2 px-4 rounded-lg transition duration-300 h-auto"
                >
                    Filter
                </button>
            </div>

            <div className="hotel-grid
                    grid grid-cols-3 grid-rows-3
                    gap-6
                    max-w-6xl
                    mx-auto
                    px-6
                    py-8  "
            >
                {currentHotels.map((hotel) => (
                    <HotelCard
                        key={hotel.id}
                        hotel={hotel}
                    />
                ))}
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 my-8">
   
    <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3.5 py-2 rounded-xl text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors duration-200"
    >
        Previous
    </button>

   
    {Array.from({ length: totalPages }, (_, index) => {
        const pageNum = index + 1;
        const isActive = currentPage === pageNum;
        
        return (
            <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-9 h-9 flex items-center justify-center text-sm font-semibold rounded-xl transition-all duration-200 ${
                    isActive
                        ? "bg-indigo-600 text-white shadow-sm shadow-indigo-100"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent hover:border-slate-200"
                }`}
            >
                {pageNum}
            </button>
        );
    })}


    <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3.5 py-2 rounded-xl text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors duration-200"
    >
        Next
    </button>
</div>
        </div>
    );
}

export default Hotels;