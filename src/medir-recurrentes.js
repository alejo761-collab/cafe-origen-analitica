const ventasDia1 = require("./datos")
const { clientesRecurrentes } = require("./analitica")
const { generarVentas } = require("./generador")

const resultadoDia1 = clientesRecurrentes(ventasDia1)
console.log("Verificación Día 1:", resultadoDia1)

const tamanios = [1000, 2000, 4000, 8000, 16000]
const mediciones = []

for (const n of tamanios) {
    const dataset = generarVentas(n);
    const etiqueta = `clientesRecurrentes n=${n}`

    const inicio = performance.now()
    console.time(etiqueta);
    clientesRecurrentes(dataset)
    console.timeEnd(etiqueta)
    const duracionMs = performance.now() - inicio

    mediciones.push({
        n,
        tiempo_ms: Number(duracionMs.toFixed(2))
    })
}

console.table(mediciones);

const base = mediciones[mediciones.length - 1]
const factor100k = 100000 / base.n 
const factor1M = 1000000 / base.n 
const est100kMs = base.tiempo_ms * (factor100k ** 2)
const est1MMs = base.tiempo_ms * (factor1M ** 2)

console.log(`Estimación 100.000 ventas: ${(est100kMs / 1000).toFixed(2)} s`)
console.log(`Estimación 1.000.000 ventas: ${(est1MMs / 1000 / 60).toFixed(2)} min`)

if (est100kMs < 120000) {
    const dataset100k = generarVentas(100000)
    console.time("clientesRecurrentes n=100000")
    clientesRecurrentes(dataset100k);
    console.timeEnd("clientesRecurrentes n=100000")
} else {
    console.log("Se omite n=100000 porque la estimación supera los 2 minutos.")
}