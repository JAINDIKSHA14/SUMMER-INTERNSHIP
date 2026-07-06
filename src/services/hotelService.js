import api from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";


const hotelService={

    getHotels:async()=>{
         const response=await api.get(ENDPOINTS.GETHOTELS)

         return response.data
    },


    singleHotel:async(id)=>{
        const response=await api.get(ENDPOINTS.SINGLEHOTEL(id))
        return response.data
    },

     searchHotels: async (searchTerm) => {
        const response = await api.get(ENDPOINTS.SEARCHHOTELS, {
            params: {
                search: searchTerm,
            },
        });

        return response.data.data;
    },

    filterByLocation:async(location ="")=>{
        const response = await api.get(
            ENDPOINTS.FILTERBYLOCATION,
            {
                params: {
                    location: location
                }
            }
        );

        return response.data;
    }
}

export default hotelService