'use client'

import { useEffect } from 'react'
import useOrdersStore from '@/lib/stores/useOrdersStore'


export default function ClientWrapper({ children }) {

 const getOrders = useOrdersStore((state) => state.getOrders)
 const pushOrder = useOrdersStore((state) => state.pushOrder)
  useEffect(() => {

    getOrders()

    const eventSource = new EventSource('/api/events');

    eventSource.onopen = () => {
     console.log('Conexión SSE establecida');
    };

    eventSource.onmessage = (event) => {
     console.log('evento recibido', event);
     const eventPayload = JSON.parse(event.data)
     if(eventPayload.type === 'order_push'){
        console.log('evento recibido order_push data', eventPayload.data.data);
          pushOrder(eventPayload.data.data)
     }
    };

    eventSource.onerror = (error) => {
      console.error('Error SSE:', error);
    };

    // Limpiar al desmontar
    return () => {
      eventSource.close();
    };
  }, [])

  return (
    <div>
      {children} 
    </div>
  )
}