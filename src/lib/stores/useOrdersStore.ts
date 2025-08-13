import { create } from "zustand"
import axios  from "axios"

const baseUrl = 'http://localhost:3000';

const useOrdersStore = create((set,get) => ({

   orders: [],
   loading: true,
   error: null,
   getOrders: async () => {
    set({loading: true, error: null})
    try{
        const {data} = await axios.get(`${baseUrl}/api/orders`);
        console.log('dataOrders', data);
        set({orders:data.reverse()})
    }catch(error){
        console.error('Error:', error.response?.status)
        console.error('Mensaje:', error.response?.data)
        set({error:error})
        set({error: error.response?.data || error.message})
    }
    finally{
        set({loading:false})
    }
   },

   pushOrder: async (receivedOrder: any) => {
   set((state: any)=>({
        orders: [receivedOrder, ...state.orders]
    }))
    console.log('orders en el store al insertar', get().orders);
    return get().orders;
}

}))




export default useOrdersStore;