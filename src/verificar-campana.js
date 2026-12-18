const ventasDia1 = require("./datos")
const catalogo = require("./catalogo")
const {
    comboRegaloFuerzaBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require("./analitica");

console.log("=== comboRegalo (87.000) ===")
console.log("Fuerza bruta:", comboRegaloFuerzaBruta(catalogo, 87000))
console.log("Optimizada  :", comboRegalo(catalogo, 87000))

console.log("\n=== comboRegalo (61.000) ===")
console.log("Optimizada  :", comboRegalo(catalogo, 61000))

console.log("\n=== comboRegalo sin combinación (50.000) ===")
console.log("Optimizada  :", comboRegalo(catalogo, 50000))

console.log("\n=== comboRegalo catálogo vacío ===")
console.log("Optimizada  :", comboRegalo([], 87000))

console.log("\n=== productoEstrellaPorCiudad (Día 1) ===")
console.log(productoEstrellaPorCiudad(ventasDia1))
console.log("Vacío:", productoEstrellaPorCiudad([]))

console.log("\n=== primerClienteUnico (Día 1) ===")
console.log("Cliente único:", primerClienteUnico(ventasDia1))
console.log("Vacío:", primerClienteUnico([]))