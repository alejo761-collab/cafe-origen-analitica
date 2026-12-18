const ventasDia1 = require("./datos");
const { generarVentas } = require("./generador");
const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente
} = require("./analitica")

function recurrentesDesdeMapa(mapaCompras) {
    const resultado = []
    for (const [cliente, cantidad] of mapaCompras.entries()) {
        if (cantidad > 1) {
            resultado.push(cliente)
        }
    }
    return resultado;
}

function ordenarLista(arr) {
    return [...arr].sort()
}

function verificarConjunto(etiqueta, ventas) {
    const orig = ordenarLista(clientesRecurrentes(ventas))
    const viaSet = ordenarLista(clientesRecurrentesSet(ventas))
    const viaMap = ordenarLista(recurrentesDesdeMapa(comprasPorCliente(ventas)))

    const iguales =
        JSON.stringify(orig) === JSON.stringify(viaSet) &&
        JSON.stringify(viaSet) === JSON.stringify(viaMap);

    console.log(`[${etiqueta}] Paridad (ordenados):`, iguales ? "OK" : "DIFERENTE")
    if (!iguales) {
        console.log({ orig, viaSet, viaMap })
    }
}

verificarConjunto("Día 1", ventasDia1)
verificarConjunto("5.000 ventas", generarVentas(5000))

const tamanos = [1000, 10000, 100000]
const tabla = []

for (const n of tamanos) {
    const dataset = generarVentas(n)
    const fila = { n, original: "omitido (>10k)", set: "", map: "" }

    if (n <= 10000) {
        const labelOrig = `original n=${n}`
        const t0 = performance.now()
        console.time(labelOrig)
        clientesRecurrentes(dataset)
        console.timeEnd(labelOrig)
        fila.original = `${(performance.now() - t0).toFixed(2)} ms`
    }

    const labelSet = `set n=${n}`
    const t1 = performance.now()
    console.time(labelSet)
    clientesRecurrentesSet(dataset)
    console.timeEnd(labelSet)
    fila.set = `${(performance.now() - t1).toFixed(2)} ms`

    const labelMap = `map n=${n}`
    const t2 = performance.now()
    console.time(labelMap)
    recurrentesDesdeMapa(comprasPorCliente(dataset))
    console.timeEnd(labelMap)
    fila.map = `${(performance.now() - t2).toFixed(2)} ms`

    tabla.push(fila)
}

console.table(tabla)