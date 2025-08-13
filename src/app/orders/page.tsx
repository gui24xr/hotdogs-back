
import { OrdersContainer } from "@/components";
import { Suspense } from "react";



export default async function OrdersPage() {
 
    return (<div className="flex flex-col items-center justify-center min-h-screen">
        <Suspense fallback={<div>Loading...</div>}>
            <OrdersContainer/>
        </Suspense>
    </div>);
}