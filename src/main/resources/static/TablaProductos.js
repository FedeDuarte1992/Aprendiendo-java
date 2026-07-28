// Componente que simula la estructura de React con Estado (useState) y Efecto (useEffect)
function TablaProductos() {
    // 1. Estado inicial: lista vacía y bandera de cargando
    let estado = {
        productos: [],
        cargando: true
    };

    const contenedor = document.getElementById('app-react');

    // 2. Función para renderizar la interfaz (UI declarativa)
    function render() {
        if (estado.cargando) {
            contenedor.innerHTML = '<h3>⏳ Cargando stock desde Spring Boot...</h3>';
            return;
        }

        if (estado.productos.length === 0) {
            contenedor.innerHTML = '<h3>📦 No hay productos en el inventario.</h3>';
            return;
        }

        let html = `
            <h2>📦 Inventario de Fábrica (Vista React)</h2>
            <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%; text-align: left;">
                <thead>
                    <tr style="background-color: #f2f2f2;">
                        <th>ID</th>
                        <th>SKU</th>
                        <th>Nombre</th>
                        <th>Cantidad</th>
                    </tr>
                </thead>
                <tbody>
        `;

        estado.productos.forEach(p => {
            html += `
                <tr>
                    <td>${p.id}</td>
                    <td><strong>${p.sku}</strong></td>
                    <td>${p.nombre}</td>
                    <td>${p.cantidad} u.</td>
                </tr>
            `;
        });

        html += `
                </tbody>
            </table>
        `;

        contenedor.innerHTML = html;
    }

    // 3. Efecto (useEffect): Petición asincrónica al montar el componente
    async function efectoCargarDatos() {
        try {
            const respuesta = await fetch('/api/productos');
            const datos = await respuesta.json();

            // Actualizamos el estado (equivalente a setProductos)
            estado.productos = datos;
        } catch (error) {
            console.error('🚨 Error al conectar con la API:', error);
        } finally {
            estado.cargando = false;
            render(); // Re-renderizamos cuando cambia el estado
        }
    }

    // Ejecución inicial (Render -> Efecto)
    render();
    efectoCargarDatos();
}

// Inicializamos el componente cuando carga la página
document.addEventListener('DOMContentLoaded', TablaProductos);