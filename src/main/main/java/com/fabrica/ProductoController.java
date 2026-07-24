package com.fabrica;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private final StockRepository repositorio;

    @Autowired
    public ProductoController(StockRepository repositorio) {
        this.repositorio = repositorio;
    }

    @GetMapping
    public List obtenerTodos() {
        return repositorio.obtenerTodos();
    }

    @PostMapping
    public String guardarProducto(@RequestBody Producto producto) {
        repositorio.guardar(producto);
        return "Producto guardado con éxito en el stock";
    }
}