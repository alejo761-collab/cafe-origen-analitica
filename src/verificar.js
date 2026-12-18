const ventas = require("./datos");
const {
    totalVendido,
    unidadesVendidas,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
} = require("./analitica");

const ordenOriginalIds = ventas.map((v) => v.id)

function esIgual(a, b) {
    if (Number.isNaN(a) && Number.isNaN(b)) return true;
    return a === b

}
function compararPar(nombre, valorCiclo, valorMetodo) {
    const estado = esIgual(valorCiclo, valorMetodo) ? "OK" : "DIFERENTE"
    console.log(`${nombre}: ${estado} (ciclo=${valorCiclo}, metodo=${valorMetodo}) `)

}
const casos = [
    { etiqueta: "arregloVacio", datos: [] },
    { etiqueta: "arrayUnElemento", datos: [{ ciudad: "Latveria" }] },
    { etiqueta: "arrayConDatos", datos: ventas }
]

for (const caso of casos) {
    console.log(`--- caso: ${caso.etiqueta}---`)

    compararPar(
        "totalVendido vs totalVendidoM",
        totalVendido(caso.datos),
        totalVendidoM(caso.datos)
    )

    compararPar(
        "unidadesVendidas vs unidadesVendidasM",
        unidadesVendidas(caso.datos),
        unidadesVendidasM(caso.datos)
    )

    compararPar(
        "ventasPorCiudad vs ventasPorCiudadM",
        ventasPorCiudad(caso.datos, "Medellin"),
        ventasPorCiudadM(caso.datos, "Medellin")
    )
}
console.log("\n--- Agrupaciones y ranking ---")
console.log("totalPorCiudad:", totalPorCiudad(ventas))
console.log("unidadesPorProducto:", unidadesPorProducto(ventas))
console.log("topProductosPorValor:", topProductosPorValor(ventas,3))

const ordenDespuesIds = ventas.map((v) => v.id)
const conservarOrden = JSON.stringify(ordenOriginalIds) === JSON.stringify(ordenDespuesIds)
console.log("conserva orden original de ventas:", conservarOrden ? "Ok" : "DIFERENTE")