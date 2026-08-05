import React, { useState } from 'react';

export function FormularioProducto({ onProductoAgregado }) {
    const [id, setId] = useState('');
    const [sku, setSku] = useState('');
    const [nombre, setNombre] = useState('');
    const [cantidad, setCantidad] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Si el usuario escribe "003", le anteponemos el prefijo "TOR-"
        let skuFormateado = sku.trim().toUpperCase();
        if (skuFormateado && !skuFormateado.startsWith('TOR-')) {
            skuFormateado = 'TOR-' + skuFormateado;
        }

        const nuevoProducto = {
            id: parseInt(id),
            sku: skuFormateado,
            nombre: nombre,
            cantidad: parseInt(cantidad)
        };

        try {
            const respuesta = await fetch('http://localhost:8080/api/productos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(nuevoProducto)
            });

            if (respuesta.ok) {
                // Limpiamos las cajas del formulario
                setId('');
                setSku('');
                setNombre('');
                setCantidad('');

                // Avisamos a App.jsx que recargue la lista de la API
                onProductoAgregado();
            } else {
                const errorMsg = await respuesta.text();
                alert(`🚨 Error al guardar: ${errorMsg}`);
            }
        } catch (error) {
            console.error('🚨 Error en la petición POST:', error);
        }
    };

    return (
        <div style={{ backgroundColor: '#f1f3f5', padding: '15px', borderRadius: '6px', marginBottom: '20px' }}>
            <h3>➕ Agregar Nuevo Producto</h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                    type="number"
                    placeholder="ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    required
                    style={{ width: '70px', padding: '6px' }}
                />

                <input
                    type="text"
                    placeholder="SKU (ej: 003)"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    required
                    style={{ padding: '6px' }}
                />

                <input
                    type="text"
                    placeholder="Nombre del producto"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                    style={{ padding: '6px' }}
                />

                <input
                    type="number"
                    placeholder="Cantidad"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    required
                    style={{ width: '100px', padding: '6px' }}
                />

                <button type="submit" style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
                    Guardar Producto
                </button>
            </form>
        </div>
    );
}