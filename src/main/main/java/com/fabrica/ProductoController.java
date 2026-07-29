package com.fabrica;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "*")
public class ProductoController {

    private final StockRepository repositorio;

    @Autowired
    public ProductoController(StockRepository repositorio) {
        this.repositorio = repositorio;
    }

    @GetMapping
    public List<Producto> obtenerTodos() {
        return repositorio.obtenerTodos();
    }

    @PostMapping
    public ResponseEntity<String> guardarProducto(@RequestBody Producto producto) {
        try {
            repositorio.guardar(producto);
            return ResponseEntity.ok("Producto guardado con éxito");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}