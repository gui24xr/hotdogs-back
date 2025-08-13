// En cualquier componente, API route, o función
import { eventEmitter } from '@/lib/eventEmitter';

// Función para enviar evento
export function sendCustomEvent(type, message, data = null) {
  eventEmitter.emit('pushEvent', {
    type,
    message,
    data,
    timestamp: new Date().toISOString()
  });
}

