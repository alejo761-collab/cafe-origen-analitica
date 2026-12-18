const { generarVentas } = require("./generador")
const { totalCiudadCadena, totalCiudadUnaPasada } = require("./analitica")
const ventas10k = generarVentas(10000)
const ciudadObjetivo = "Bogotá"
const resultadoCadena = totalCiudadCadena(ventas10k, ciudadObjetivo)
const resultadoUnaPasada = totalCiudadUnaPasada(ventas10k, ciudadObjetivo)

console.log("Total cadena (10.000):", resultadoCadena)
console.log("Total una pasada (10.000):", resultadoUnaPasada)
console.log("Coinciden:", resultadoCadena === resultadoUnaPasada ? "OK" : "DIFERENTE")