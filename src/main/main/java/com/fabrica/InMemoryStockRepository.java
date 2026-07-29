package com.fabrica;

import org.springframework.stereotype.Repository;
import java.util.ArrayList;
import java.util.List;

@Repository
public class InMemoryStockRepository implements StockRepository {

    // Esta es tu "base de datos" por ahora
    private List<Producto> baseDeDatos = new ArrayList<>();
    public InMemoryStockRepository(){
        baseDeDatos.add(new Producto(1,"Tornillo 10mm","TOR-001",500));
        baseDeDatos.add(new Producto(2,"Tuerca 10mm","TUE-001",200));
        baseDeDatos.add(new Producto(3,"Tornillo 13mm","TOR-201",500));
        baseDeDatos.add(new Producto(3,"Tornillo 14mm","TOR-202",520));
        baseDeDatos.add(new Producto(3,"Tornillo 15mm","TOR-203",520));
        baseDeDatos.add(new Producto(3,"Tornillo 16mm","TOR-204",520));
    }

    @Override
    public void guardar(Producto producto) {
        baseDeDatos.add(producto);
    }

    @Override
    public List<Producto> obtenerTodos() {
        return baseDeDatos;
    }
}