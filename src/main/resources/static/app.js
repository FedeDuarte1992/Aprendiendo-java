// Función asincrónic que consume la API de Spring Boot usando Fetch y Async/Await
async function cargarProductos() {
    const listaUI = document.getElementById('lista-productos');

    try {
        const respuesta = await fetch('/api/productos');

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const productos = await respuesta.json();

        // Limpiamos el texto de "Cargando..."
        listaUI.innerHTML = '';

        if (productos.length === 0) {
            listaUI.innerHTML = '<li>No hay productos en el stock.</li>';
            return;
        }

        // Renderizamos cada producto en el HTML
        productos.forEach(producto => {
            const li = document.createElement('li');
            li.textContent = `📌 [SKU: ${producto.sku}] ${producto.nombre} - Cantidad: ${producto.cantidad}`;
            listaUI.appendChild(li);
        });

    } catch (error) {
        console.error('🚨 Error al conectar con el servidor:', error);
        listaUI.innerHTML = '<li style="color: red;">Error al cargar el stock desde la API.</li>';
    }
}

// Ejecutamos la función apenas cargue la página
document.addEventListener('DOMContentLoaded', cargarProductos);