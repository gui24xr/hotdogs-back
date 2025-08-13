// lib/eventEmitter.js
import { EventEmitter } from 'events';

// Crear una instancia global
if (!global.eventEmitter) {
  global.eventEmitter = new EventEmitter();
}

export const eventEmitter = global.eventEmitter;


//---------------------------
