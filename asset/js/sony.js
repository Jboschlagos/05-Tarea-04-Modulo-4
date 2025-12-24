// Clase base
class Producto {
    constructor(nombre, modelo, precio, categoria) {
        this.nombre = nombre;
        this.modelo = modelo;
        this.precio = precio;
        this.categoria = categoria;
    }
}

// Categorías
class Televisor extends Producto {
    constructor(nombre, modelo, precio, pulgadas) {
        super(nombre, modelo, precio, "Televisor");
        this.pulgadas = pulgadas;
    }
}

class Camara extends Producto {
    constructor(nombre, modelo, precio, tipo) {
        super(nombre, modelo, precio, "Cámara");
        this.tipo = tipo;
    }
}

class Consola extends Producto {
    constructor(nombre, modelo, precio) {
        super(nombre, modelo, precio, "Consola");
    }
}

// Mostrar en HTML
const contenedorSony = document.getElementById("sony");

const productos = [
    new Televisor("Bravia", "XR-55", 899990, 55),
    new Camara("Alpha", "A6400", 749990, "Mirrorless"),
    new Consola("PlayStation", "PS5", 649990)
];

productos.forEach(p => {
    const item = document.createElement("p");
    item.textContent = `${p.categoria} | ${p.nombre} ${p.modelo} | $${p.precio}`;
    contenedorSony.appendChild(item);
});
