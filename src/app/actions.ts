'use server'

import axios from 'axios';

async function handleOrderAction(formData: FormData) {
  
    const actionName = formData.get('actionName');
    const orderId = formData.get('orderId');
    console.log('actionName', actionName);
    console.log('orderId', orderId);

   if(actionName === 'ORDER_CONFIRM') {
   // const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders/${orderId}/confirm`);
    console.log('envio mensaje a whatsapp para confirmar orden al cliente.');
    axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders/${orderId}/confirm`);
   }

   return {
    actionName,
    orderId
   }
}


export { handleOrderAction }

