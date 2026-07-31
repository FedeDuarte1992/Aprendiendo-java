import { useState, useEffect } from 'react';
import { TablaProductos } from './components/TablaProductos';

export function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Efecto que se dispara 1 sola vez al cargar la app en el navegador
  useEffect(() => {
    async function obtenerStock() {
      try {
        const respuesta = await fetch('http://localhost:8080/api/productos');

        if (!respuesta.ok) {
          throw new Error('Error en la respuesta del servidor Java');
        }

        const datos = await respuesta.json();
        setProductos(datos); // Guardamos la lista en el Estado
      } catch (error) {
        console.error('🚨 Error al conectar con Spring Boot:', error);
      } finally {
        setCargando(false); // Desactivamos el cartel de "Cargando..."
      }
    }

    obtenerStock();
  }, []); // Array de dependencias vacío = ejecuta al montar el componente

  return (
      <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
        <h1>📦 Control de Stock - Fábrica (React + Vite)</h1>
        <hr style={{ marginBottom: '20px' }} />

        {/* Le pasamos el Estado a nuestro componente hijo como Props */}
        <TablaProductos productos={productos} cargando={cargando} />
      </div>
  );
}

export default App;