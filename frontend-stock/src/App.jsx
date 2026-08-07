import { useState, useEffect } from 'react';
import { TablaProductos } from './components/TablaProductos';
import { FormularioProducto } from './components/FormularioProducto';

export function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  async function obtenerStock() {
    try {
      const respuesta = await fetch('http://localhost:8080/api/productos');
      const datos = await respuesta.json();
      setProductos(datos);
    } catch (error) {
      console.error('🚨 Error al conectar con Spring Boot:', error);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    obtenerStock();
  }, []);

  return (
      <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
        <h1>📦 Control de Stock - Fábrica (React + Vite)</h1>
        <hr style={{ marginBottom: '20px' }} />

        {/* Le pasamos obtenerStock para que la tabla se actualice sola al guardar */}
        <FormularioProducto onProductoAgregado={obtenerStock} />

        {/* Tabla de Productos */}
        <TablaProductos productos={productos} cargando={cargando} />
      </div>
  );
}

export default App;

/* Le pasamos obtenerStock para que la tabla se actualice sola al guardar */
/* Le pasamos obtenerStock para que la tabla se actualice sola al guardar */
/* Le pasamos obtenerStock para que la tabla se actualice sola al guardar */
/* Le pasamos obtenerStock para que la tabla se actualice sola al guardar */