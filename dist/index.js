"use strict";
// Desarrollado por Jaime Merino
// Ejercicio 1
// Codifique un Ejercicio donde el objeto necesite 5 atributos como: nombre, 
// apellido, teléfono, correo, codIdentificacion. Solamente el ultimo atributo 
// debe de tener su modificador como privado. Imprima en pantalla los atributos 
// del objeto sin utilizar métodos.
Object.defineProperty(exports, "__esModule", { value: true });
class Persona {
    constructor(nombre, apellido, telefono, correo, codIdentificacion) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.codIdentificacion = codIdentificacion;
    }
}
console.log("========== EJERCICIO 1 ==========");
const persona1 = new Persona("Jaime", "Merino", "77778888", "ja.merinoma@gmail.com", "U20251523");
console.log("Nombre:", persona1.nombre);
console.log("Apellido:", persona1.apellido);
console.log("Teléfono:", persona1.telefono);
console.log("Correo:", persona1.correo);
// El atributo privado no se puede imprimir directamente
// console.log(persona1.codIdentificacion);
// Ejercicio 2
// Codifique un Ejercicio donde se evalúe el precio a pagar por un producto, 
// los atributos pueden ser a su criterio, tomar en cuenta que se debe de manejar 
// un parámetro descuento que seria un porcentaje, el parámetro se debe de enviar 
// en la función no debe de inicializarse con el objeto.
// El método que cree debe de mostrar el siguiente mensaje:
// ****Cantidad de producto: cantidad*****
// ****Precio: $Precio******
// ****Descuento: $descuento****
// ****Iva: $iva****
// ****Total a pagar******
class Producto {
    constructor(nombre, cantidad, precio) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precio = precio;
    }
    calcularPago(descuentoPorcentaje) {
        const subtotal = this.cantidad * this.precio;
        const descuento = subtotal * (descuentoPorcentaje / 100);
        const iva = subtotal * 0.13;
        const total = subtotal - descuento + iva;
        console.log("========== EJERCICIO 2 ==========");
        console.log(`Cantidad de producto: ${this.cantidad}`);
        console.log(`Precio: $${this.precio}`);
        console.log(`Descuento: $${descuento.toFixed(2)}`);
        console.log(`IVA: $${iva.toFixed(2)}`);
        console.log(`Total a pagar: $${total.toFixed(2)}`);
    }
}
const producto1 = new Producto("Laptop", 2, 500);
producto1.calcularPago(10); // Yo coloqué un 10% de descuento
// Ejercicio 3
// Codifique un Ejercicio en el cual se pueda verificar la edad de una persona utilizando
// solamente la fecha de nacimiento, y calcular su estado por medio de la edad,
// si es 0 a 2 años = bebe , mayor de 2 a 10 es niño/niña, mayor de 10 a 14 = pre adolescente, 
// mayor de 14 a 17 = adolescente, mayor e igual a 18 a 30= joven, mayor de 30 a 50 = adulto, 
// de 50 en adelante = adulto mayor.
class VerificadorEdad {
    constructor(fechaNacimiento) {
        this.fechaNacimiento = new Date(fechaNacimiento);
    }
    calcularEdad() {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();
        const mes = hoy.getMonth() - this.fechaNacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < this.fechaNacimiento.getDate())) {
            edad--;
        }
        return edad;
    }
    obtenerEstado() {
        const edad = this.calcularEdad();
        if (edad >= 0 && edad <= 2)
            return "Bebé";
        if (edad > 2 && edad <= 10)
            return "Niño/Niña";
        if (edad > 10 && edad <= 14)
            return "Pre-adolescente";
        if (edad > 14 && edad <= 17)
            return "Adolescente";
        if (edad >= 18 && edad <= 30)
            return "Joven";
        if (edad > 30 && edad <= 50)
            return "Adulto";
        return "Adulto mayor";
    }
    mostrarResultado() {
        console.log("========== EJERCICIO 3 ==========");
        const edad = this.calcularEdad();
        const estado = this.obtenerEstado();
        console.log(`Edad: ${edad} años`);
        console.log(`Estado: ${estado}`);
    }
}
const personaEdad = new VerificadorEdad("1983-06-15");
personaEdad.mostrarResultado();
//# sourceMappingURL=index.js.map