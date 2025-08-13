'use client'
import { useEffect, useState } from 'react';

export default function SSEClient() {
  const [events, setEvents] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const eventSource = new EventSource('/api/events');

    eventSource.onopen = () => {
      setConnected(true);
      console.log('Conexión SSE establecida');
    };

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setEvents(prev => [...prev, data]);
    };

    eventSource.onerror = (error) => {
      console.error('Error SSE:', error);
      setConnected(false);
    };

    // Limpiar al desmontar
    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <div>
      <h2>Server-Sent Events</h2>
      <p>Estado: {connected ? '🟢 Conectado' : '🔴 Desconectado'}</p>
      
      <div>
        <h3>Eventos recibidos:</h3>
        {events.map((event, index) => (
          <div key={index} style={{border: '1px solid #ccc', margin: '5px', padding: '10px'}}>
            <strong>Tipo:</strong> {event.type}<br/>
            <strong>Mensaje:</strong> {event.message}<br/>
            <strong>Timestamp:</strong> {event.timestamp}
          </div>
        ))}
      </div>
    </div>
  );
}