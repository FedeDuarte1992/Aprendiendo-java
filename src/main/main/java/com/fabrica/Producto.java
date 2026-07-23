package com.fabrica;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

@Entity
@Table(name="productos")

public  class Producto{
    private Integer id;
    private String nombre;
    private String sku;
    private Integer cantidad;

    public  Producto (Integer id, String nombre, String sku, Integer cantidad) {
        this.id = id;
        this.nombre = nombre;
        this.sku = sku;
        this.cantidad = cantidad;

    }

    public Integer getId() {return id;}
    public String getNombre() {return nombre;}
    public String getSku() {return sku;}
    public Integer getCantidad() {return cantidad;}

    @Override
    public String toString() {
        return "Producto{id=" + id + ", nombre=" + nombre + ", sku=" + sku + " , cantidad= " + cantidad+"}";

    }

}
