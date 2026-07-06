import { BrowserRouter, Routes, Route } from "react-router-dom";

import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import SearchHotels from "./pages/SearchHotels";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Hotels />} />

                <Route
                    path="/hotels/:id"
                    element={<HotelDetails />}
                />

                <Route
                    path="/search"
                    element={<SearchHotels />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;