package com.fabrica;

import org.springframework.stereotype.Repository;
import java.util.ArrayList;
import java.util.List;

@Repository
public class InMemoryStockRepository implements StockRepository {

    private final List<Producto> baseDeDatos = new ArrayList<>();

    public InMemoryStockRepository() {
        baseDeDatos.add(new Producto(1, "Tornillo 10mm", "TOR-001", 500));
        baseDeDatos.add(new Producto(2, "Tuerca 10mm", "TUE-002", 200));
    }

    @Override
    public void guardar(Producto producto) {
        // Validamos si ya existe el SKU en la memoria
        boolean existeSku = baseDeDatos.stream()
                .anyMatch(p -> p.getSku().equalsIgnoreCase(producto.getSku()));

        if (existeSku) {
            throw new IllegalArgumentException("El SKU " + producto.getSku() + " ya existe en el stock.");
        }

        baseDeDatos.add(producto);
    }

    @Override
    public List<Producto> obtenerTodos() {
        return baseDeDatos;
    }
}