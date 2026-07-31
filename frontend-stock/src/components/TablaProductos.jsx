import React from 'react';

export function TablaProductos({ productos, cargando }) {
    // 1. Si está cargando, devolvemos una etiqueta de encabezado
    if (cargando) {
        return <h3>⏳ Cargando inventario desde Spring Boot...</h3>;
    }

    // 2. Si no hay productos, mostramos el mensaje de lista vacía
    if (productos.length === 0) {
        return <h3>📦 No hay productos registrados.</h3>;
    }

    // 3. Renderizamos la tabla con sus encabezados y el recorrido del array
    return (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%', textAlign: 'left' }}>
            <thead>
            <tr style={{ backgroundColor: '#e9ecef' }}>
                <th>ID</th>
                <th>SKU</th>
                <th>Nombre</th>
                <th>Cantidad</th>
            </tr>
            </thead>
            <tbody>
            {productos.map((p) => (
                <tr key={p.id}>
                    <td>{p.id}</td>
                    <td><strong>{p.sku}</strong></td>
                    <td>{p.nombre}</td>
                    <td>{p.cantidad} u.</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}