function AplicacionStock() {
    let estado = {
        productos: [],
        cargando: true
    };

    const contenedor = document.getElementById('app-react');

    // 1. Dibuja la estructura base fija solo una vez
    contenedor.innerHTML = `
        <h2>📦 Control de Stock - Fábrica</h2>
        
        <div style="background-color: #f1f3f5; padding: 15px; border-radius: 6px; margin-bottom: 20px;">
            <h3>➕ Agregar Nuevo Producto</h3>
            <form id="form-producto" style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
                <input type="number" id="input-id" placeholder="ID" required style="width: 70px; padding: 6px;">
                <input type="text" id="input-sku" placeholder="SKU (ej: TOR-002)" required style="padding: 6px;">
                <input type="text" id="input-nombre" placeholder="Nombre" required style="padding: 6px;">
                <input type="number" id="input-cantidad" placeholder="Cantidad" required style="width: 100px; padding: 6px;">
                <button type="submit" style="background-color: #28a745; color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer;">
                    Guardar Producto
                </button>
            </form>
        </div>

        <div id="vista-tabla"></div>
    `;

    const vistaTabla = document.getElementById('vista-tabla');
    const formulario = document.getElementById('form-producto');

    // 2. Escuchador de eventos (se vincula solo UNA vez para no congelar la pantalla)
    formulario.addEventListener('submit', guardarProducto);

    // 3. Función que renderiza SOLO la tabla
    function renderTabla() {
        if (estado.cargando) {
            vistaTabla.innerHTML = '<h3>⏳ Cargando inventario desde Spring Boot...</h3>';
            return;
        }

        if (estado.productos.length === 0) {
            vistaTabla.innerHTML = '<h3>📦 No hay productos en el inventario.</h3>';
            return;
        }

        let filas = '';
        estado.productos.forEach(function(p) {
            filas += `
                <tr>
                    <td>${p.id}</td>
                    <td><strong>${p.sku}</strong></td>
                    <td>${p.nombre}</td>
                    <td>${p.cantidad} u.</td>
                </tr>
            `;
        });

        vistaTabla.innerHTML = `
            <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%; text-align: left;">
                <thead>
                    <tr style="background-color: #e9ecef;">
                        <th>ID</th>
                        <th>SKU</th>
                        <th>Nombre</th>
                        <th>Cantidad</th>
                    </tr>
                </thead>
                <tbody>
                    ${filas}
                </tbody>
            </table>
        `;
    }

    // 4. Petición GET al backend
    async function cargarDatos() {
        try {
            const respuesta = await fetch('/api/productos');
            const datos = await respuesta.json();
            estado.productos = datos;
        } catch (error) {
            console.error('🚨 Error al conectar con la API:', error);
        } finally {
            estado.cargando = false;
            renderTabla();
        }
    }

    // 5. Petición POST al backend
    async function guardarProducto(e) {
        e.preventDefault();

        const nuevoProducto = {
            id: parseInt(document.getElementById('input-id').value),
            sku: document.getElementById('input-sku').value,
            nombre: document.getElementById('input-nombre').value,
            cantidad: parseInt(document.getElementById('input-cantidad').value)
        };

        try {
            const respuesta = await fetch('/api/productos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(nuevoProducto)
            });

            if (respuesta.ok) {
                // Limpiamos los inputs del formulario
                formulario.reset();
                // Volvemos a pedir los datos a Spring Boot
                await cargarDatos();
            } else {
                alert('Error al guardar el producto');
            }
        } catch (error) {
            console.error('🚨 Error en la petición POST:', error);
        }
    }

    // Carga inicial
    cargarDatos();
}

document.addEventListener('DOMContentLoaded', AplicacionStock);