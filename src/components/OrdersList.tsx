"use client"
import { List } from "antd";
import { useEffect } from "react";
import OrderCard from "./OrderCard";
import useOrdersStore from "@/lib/stores/useOrdersStore";

export default function OrdersList({}) {

    const orders = useOrdersStore((state) => state.orders)
    const loading = useOrdersStore((state) => state.loading)
    const error = useOrdersStore((state) => state.error)

    useEffect(() => {
        console.log('orders en el list', orders);
    }, [orders]);

    if(loading){
        return <div>Loading...</div>
    }

    if(error){
        return <div>Error: {error}</div>
    }

    return (
      <div>
        <div className="w-full flex flex-col items-center justify-center bg-green-500 text-white p-4" >
            <span className="text-gray-500 text-lg">Lista de pedidos</span>
            <p className="text-gray-400 mt-2">Los pedidos aparecerán aquí cuando lleguen</p>
        </div>
            <List
                className="w-full border border-gray-200 rounded-lg min-h-screen bg-white"
                dataSource={orders}
                locale={{
                  emptyText: (
                      <div className="text-center py-8">
                          <span className="text-gray-500 text-lg">�� No hay pedidos aún</span>
                          <p className="text-gray-400 mt-2">Los pedidos aparecerán aquí cuando lleguen</p>
                      </div>
                  )
              }}
                renderItem={(item, index) =>
                    <div className="w-full mb-3">
                        <OrderCard key={index} order={item} />
                    </div>
                }
            />;
        </div>
    )
}
