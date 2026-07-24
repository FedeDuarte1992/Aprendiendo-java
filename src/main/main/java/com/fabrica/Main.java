package com.fabrica;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration;

@SpringBootApplication(exclude = {
        DataSourceAutoConfiguration.class,
        HibernateJpaAutoConfiguration.class
})
public class Main {
    public static void main(String[] args) {
        // 1. Instanciamos el repositorio (usamos la Interfaz a la izquierda)
        StockRepository repositorio = new InMemoryStockRepository();

        // 2. Creamos productos
        Producto p1 = new Producto(1, "Tornillo 10mm", "TOR-001", 500);
        Producto p2 = new Producto(2, "Tuerca 10mm", "TUE-001", 200);

        // 3. Los guardamos
        repositorio.guardar(p1);
        repositorio.guardar(p2);

        // 4. Pedimos ver todos
        System.out.println("Productos en stock:");
        System.out.println(repositorio.obtenerTodos());
        SpringApplication.run(Main.class, args);
    }
}