// Ejercicio 1 - Objeto de un Videojuego

const videojuego = {
  nombre: "El Señor de los Anillos: La Batalla por la Tierra Media",
  genero: "Estrategia",
  precio: 799,
  disponible: true,

  mostrarInformacion() {
    return `Nombre: ${this.nombre} | Género: ${this.genero} | Precio: $${this.precio} | Disponible: ${this.disponible}`;
  },

  cambiarPrecio(nuevoPrecio) {
    this.precio = nuevoPrecio;
  },
};

// 2) Mostrar nombre y género
console.log("=== Ejercicio 1 ===");
console.log("Nombre:", videojuego.nombre);
console.log("Género:", videojuego.genero);

// 3) mostrarInformacion()
console.log(videojuego.mostrarInformacion());

// 4) Cambiar precio
videojuego.cambiarPrecio(599);

// 5) Mostrar info actualizada
console.log(videojuego.mostrarInformacion());

// 6) Agregar propiedad empresa dinámicamente
videojuego.empresa = "Electrónica del Sur";

// 7) Recorrer propiedades con for...in
for (let propiedad in videojuego) {
  if (typeof videojuego[propiedad] !== "function") {
    console.log(`${propiedad}: ${videojuego[propiedad]}`);
  }
}


// Ejercicio 2 - Sistema de Estudiantes

const estudiante = {
  nombre: "Juan",
  apellido: "Pérez",
  grupo: "A",
  promedio: 8.5,

  saludar() {
    console.log(`Hola, soy ${this.nombre} ${this.apellido}`);
  },

  get nombreCompleto() {
    return `${this.nombre} ${this.apellido}`;
  },

  set cambiarGrupo(nuevoGrupo) {
    this.grupo = nuevoGrupo;
  },
};

console.log("\n=== Ejercicio 2 ===");

// 2) Mostrar nombre completo con getter
console.log("Nombre completo:", estudiante.nombreCompleto);

// 3) Cambiar grupo con setter
estudiante.cambiarGrupo = "B";

// 4) Mostrar nuevo grupo
console.log("Nuevo grupo:", estudiante.grupo);

// 5) Convertir a texto con JSON.stringify
console.log("JSON:", JSON.stringify(estudiante));

// 6) Mostrar valores con Object.values()
console.log("Valores:", Object.values(estudiante));

// Método saludar
estudiante.saludar();


// Ejercicio 3 - Función Constructora de Autos

function Auto(marca, modelo, anio, color) {
  this.marca = marca;
  this.modelo = modelo;
  this.anio = anio;
  this.color = color;

  this.descripcion = function () {
    return `${this.marca} ${this.modelo} ${this.anio} color ${this.color}`;
  };
}

console.log("\n=== Ejercicio 3 ===");

// 2) Crear dos objetos con new
const auto1 = new Auto("Fiat", "Palio", 2020, "rojo");
const auto2 = new Auto("Renault", "Clio", 2022, "blanco");

// 3) Mostrar información de ambos autos
console.log(auto1.descripcion());
console.log(auto2.descripcion());

// 4) Modificar el color de uno
auto1.color = "azul";

// 5) Mostrar info actualizada
console.log(auto1.descripcion());

// 6) Agregar propiedad pais mediante prototype
Auto.prototype.pais = "Italia";

// 7) Mostrar pais en ambos objetos
console.log("País auto1:", auto1.pais);
console.log("País auto2:", auto2.pais);



// Ejercicio 4 - Tienda de Productos

function Producto(nombre, precio, stock) {
  this.nombre = nombre;
  this.precio = precio;
  this.stock = stock;

  this.vender = function (cantidad) {
    if (cantidad > this.stock) {
      console.log("Stock insuficiente.");
    } else {
      this.stock -= cantidad;
      console.log(`Se vendieron ${cantidad} unidades de ${this.nombre}. Stock restante: ${this.stock}`);
    }
  };

  Object.defineProperty(this, "informacionProducto", {
    get() {
      return `Nombre: ${this.nombre} | Precio: $${this.precio} | Stock: ${this.stock} | Categoría: ${this.categoria}`;
    },
  });
}

// Agregar categoría mediante prototype
Producto.prototype.categoria = "Tecnología";

console.log("\n=== Ejercicio 4 ===");

// 1) Crear dos productos
const producto1 = new Producto("Computadora portátil", 1500, 10);
const producto2 = new Producto("Ratón inalámbrico", 50, 30);

// 2) Mostrar info de ambos
console.log(producto1.informacionProducto);
console.log(producto2.informacionProducto);

// 3) Vender unidades de uno
producto1.vender(3);

// 4) Mostrar stock actualizado
console.log("Stock actualizado producto1:", producto1.stock);

// 5) Mostrar categoría compartida por prototype
console.log("Categoría producto1:", producto1.categoria);
console.log("Categoría producto2:", producto2.categoria);

// 6) Sobreescribir categoría de producto2
producto2.categoria = "Periféricos";

// 7) Verificar categorías
console.log("Categoría producto1 (mantiene original):", producto1.categoria);
console.log("Categoría producto2 (nueva categoría):", producto2.categoria);