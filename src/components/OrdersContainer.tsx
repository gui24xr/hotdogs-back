import  DataService from "@/lib/services/DataService";
import { OrdersList } from "@/components";

export default async function OrdersContainer() {

    const orders = await DataService.getOrders();
    console.log('orders', orders);
    
    return (
        <div className="w-full max-w-7xl mx-auto">
            <OrdersList orders={orders} />
        </div>
    )
    
    
}