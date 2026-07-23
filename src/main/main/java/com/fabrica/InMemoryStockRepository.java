package com.fabrica;
import java.util.ArrayList;
import java.util.List;

public class InMemoryStockRepository implements StockRepository {

    // Esta es tu "base de datos" por ahora
    private List<Producto> baseDeDatos = new ArrayList<>();

    @Override
    public void guardar(Producto producto) {
        baseDeDatos.add(producto);
    }

    @Override
    public List<Producto> obtenerTodos() {
        return baseDeDatos;
    }
}