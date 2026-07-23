package com.fabrica;
import java.util.List;

public interface StockRepository {
    void guardar(Producto producto);
    List<Producto> obtenerTodos();
}