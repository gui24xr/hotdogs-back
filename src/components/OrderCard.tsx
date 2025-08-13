import DropdownOrderMenu from "./DropdownOrderMenu";

export default function OrderCard({ order }: { order: any }) {

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'completed': return 'bg-green-100 text-green-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'pending': return 'Pendiente';
            case 'completed': return 'Completado';
            case 'cancelled': return 'Cancelado';
            default: return status;
        }
    };

    const totalItems = order.products.reduce((sum, product) => sum + product.quantity, 0);

    return (
        <div
            className="flex flex-col bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer p-4"
            >
            {/* Header - Orden y Estado */}
            <div className="flex justify-between items-start mb-3 border-b border-green-500">
             
               
               <div className="flex flex-row items-start gap-2">
               <span className="font-semibold bg-green-500 text-white px-2 rounded-md">Pedido #{order.orderNumber}</span>
               <span className="font-medium text-gray-900 text-2xl"> 👨 {order.client.name}</span>
               </div>
              
                {/* fecha y hora */}
               

                {/* estado */}
                <div className="flex flex-col gap-2 text-sm "> 
                <div className="flex flex-wrap gap-2 text-sm ">
                        <span className="font-medium text-gray-900"> 📅 {order.orderDate}</span>
                        <span className="text-gray-500">🕑 {order.orderHour}</span>
                    </div>
                    <span className={`flex items-center justify-center rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                    </span>
                </div>
                
            </div>

            {/* Info Principal */}
            <div className="w-full border-b border-green-500 px-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                {/* Cliente */}
            

                    <div>
                        <span className="font-medium text-gray-900">📞Telefono del cliente: </span>
                        <span className="text-gray-500 text-xs flex items-center">
                            {order.client.phone}
                        </span>
                    </div>

                    {/* Entrega */}
                    <div className="flex flex-col">
                        {order.deliveryInfo.type === 'delivery' && (
                            <>

                                <div className="flex flex-wrap gap-2 text-sm ">
                                    <p className="font-medium text-gray-900">🛵 Delivery:</p>
                                    <p className="text-gray-500">{order.deliveryInfo.deliveryData.address}</p>
                                    <p className="text-gray-500">{order.deliveryInfo.deliveryData.city}</p>
                                </div>
                            </>
                        )}
                        {order.deliveryInfo.type === 'pickup' && (
                            <>
                                <div className="flex flex-wrap gap-2 text-sm ">
                                    <p className="font-medium text-gray-900">📧 Takeaway:</p>
                                    <p className="text-gray-500">Retiro en local</p>
                                </div>
                            </>
                        )}
                    </div>
                  
                    {/*Notaa delivery*/}
                    <div className="flex flex-wrap gap-2 text-sm ">
                        <div>
                            <span className="font-medium text-gray-900">💬 Nota: </span>
                            <span className="text-gray-500 text-xs">{order.note || 'Sin anotaciones.'}</span>
                        </div>
                    </div>

                


            </div>


            <div className="w-full p-4">
                 <div className="w-full flex flex-col items-start space-y-2">
                    <div>
                        <span className="font-semibold text-lg text-gray-900">Detalles del pedido</span>
                    </div>
                    <div className="flex flex-col items-start gap-2 border-b border-gray-200 pb-2">

                        {order.products.map((product, index) => (
                           
                           
                            <div key={product.id || `product-${index}`} className="w-full flex flex-wrap border-b border-blue-400 space-x-5">

                                <span className="font-medium text-gray-900"><span className="text-gray-500 font-bold">{product.quantity}</span>   {product.name}</span>
                                {product.customization && (
                                    <div className="text-gray-500 text-sm flex-wrap space-x-5">
                                        {product.customization.map((item) => (
                                            <span key={item.id}> <span className="font-bold">{item.feature}:</span> {item.value}</span>
                                        ))}
                                        .
                                    </div>
                                )}
                            </div>
                            
                            
                        ))}
                    </div>
                </div>
            </div>
            <DropdownOrderMenu order={order} />
        </div >


    );
}
