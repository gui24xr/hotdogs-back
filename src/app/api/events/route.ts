// pages/api/events.js
import { eventEmitter } from '@/lib/eventEmitter';

export async function GET(request) {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    start(controller) {
      const sendEvent = (data) => {
        const message = `data: ${JSON.stringify(data)}\n\n`;
        controller.enqueue(encoder.encode(message));
      };

      // Enviar evento de conexión
      sendEvent({ type: 'connected', message: 'Conectado' });

      // Escuchar eventos personalizados
      const handleCustomEvent = (data) => {
        sendEvent(data);
      };

      eventEmitter.on('pushEvent', handleCustomEvent);

      // Limpiar al cerrar
      request.signal.addEventListener('abort', () => {
        eventEmitter.off('pushEvent', handleCustomEvent);
        controller.close();
      });
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}