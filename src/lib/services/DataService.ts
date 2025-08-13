import { connectToDatabase } from "@/lib/mongodb";
import { sendCustomEvent } from "./emitEvent";




const DataService = {
    getOrders: async () => {
        try {
            const db = await connectToDatabase();
            const ordersCollection = db.collection('orders');
            const orders = await ordersCollection.find({}).toArray();
            const parsedOrdersArray = JSON.parse(JSON.stringify(orders));
            const ordersDTOArray = parsedOrdersArray.map((order: any) => getOrderDTO(order))
            return ordersDTOArray
        } catch (error) {
            console.error('Error fetching orders from database:', error);
            return [];
        }
    },
    createOrder: async (orderData: any) => {
        try {
            const db = await connectToDatabase();
            const ordersCollection = db.collection('orders');

            const sequenceCollection = db.collection('sequences');
            const today = new Date().toISOString().split('T')[0]; // "2025-08-11"
            const sequence = await sequenceCollection.findOne({ sequenceDate: today });

            if (!sequence) {
                // Crear nuevo registro para hoy
                await sequenceCollection.insertOne({
                    sequenceDate: today,
                    orderCounter: 1
                });
                // El orderCounter será 1
            }

            if (sequence) {
                // Incrementar el contador existente
                await sequenceCollection.updateOne(
                    { sequenceDate: today },
                    { $inc: { orderCounter: 1 } }
                );
            }

            // Obtener el documento actualizado para saber el orderCounter
            const currentSequence = await sequenceCollection.findOne({ sequenceDate: today });
            const orderCounter = currentSequence?.orderCounter;

            const newOrderData = {
                ...orderData,
                status: 'pending',
                createdAt: new Date(),
                orderNumber: orderCounter
            }

            // Insertar el pedido con el ID generado
            const {insertedId} = await ordersCollection.insertOne({
                ...newOrderData
            });
            

            const createdOrder = {
                _id: insertedId,
                ...newOrderData
            }

            const createdOrderDTO = getOrderDTO(createdOrder)

            //----------------------------------------------------------------------
            sendCustomEvent('order_push', 'Nuevo pedido recibido.', { data: createdOrderDTO });

            //-----------------------------------------------------------------------


            return { success: true, message: 'Order created successfully', };
        } catch (error) {
            console.error('Error creating order in database:', error);
            return { success: false, message: 'Failed to create order' };
        }
    }
}

export default DataService;


//------------------------------------------------------------------
function getOrderDTO(order: any){
    return {
        ...order,
        receivedAt: {
            date: 'arreglar fecha', //order.createdAt.toLocaleString('es-ES', { timeZone: 'America/Buenos_Aires' }).split('T')[0],
            hour: 'arreglar hora', //order.createdAt.toLocaleString('es-ES', { timeZone: 'America/Buenos_Aires' }).split('T')[1].split(':')[0] + ':' + order.createdAt.toLocaleString('es-ES', { timeZone: 'America/Buenos_Aires' }).split('T')[1].split(':')[1],
        },
        actions:[
            {
                label: 'Confirmar',
                name: 'ORDER_CONFIRM',
                orderId: order._id,
                display: order.status === 'pending'
            },
            {
                label: 'Cancelar',
                name: 'ORDER_CANCEL',
                orderId: order._id,
                display: order.status === 'pending'
            },
            {
                label: 'En preparación',
                name: 'ORDER_PREPARING',
                orderId: order._id,
                display: order.status === 'pending'
            },
            {
                label: 'Completado',
                name: 'ORDER_COMPLETED',
                orderId: order._id,
                display: order.status === 'pending'
            },
            {
                label: 'En camino',
                name: 'ORDER_ON_THE_WAY',
                display: order.status === 'pending'
            },
            {
                label: 'Entregado',
                name: 'ORDER_DELIVERED',
                orderId: order._id,
                display: order.status === 'pending'
            },
            {
                label: 'Llamar cliente',
                name: 'ORDER_CALL_CLIENT',
                orderId: order._id,
                display: order.status === 'pending'
            },
            {
                label: 'Enviar mensaje cliente',
                name: 'ORDER_SEND_MESSAGE_CLIENT',
                orderId: order._id,
                display: order.status === 'pending'
            },
        ]
    }
}