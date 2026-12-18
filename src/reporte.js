const ventasDia1 = require("./datos")
const catalogo = require("./catalogo")
const { generarVentas } = require("./generador")

const ventas = require("./datos")
const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ventasPorCiudad,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    comboRegalo,
    mejorSemana
} = require("./analitica")

function formatoCOP(valor) {
    const numero = Number(valor)
    if (!Number.isFinite(numero)) return "$ 0"
    return `$ ${numero.toLocaleString("es-CO")} `
}
function imprimirResumenDia(ventas, titulo, fecha) {
    const ventasDia = ventasDelDia(ventas, fecha)
    console.log(`\n ${titulo} (${fecha}) `)
    console.log("-".repeat(45))
    if (ventasDia.length === 0) {
        console.log("sin ventas registradas para este día")
        console.log(`Total vendido: ${formatoCOP(0)} `)
        console.log("Unidades     : 0")
        console.log(`Ticket prom. : ${formatoCOP(0)}`)
        return
    }
    const totalDia = totalVendido(ventasDia)
    const unidadesDia = unidadesVendidas(ventasDia)
    const ticketDia = unidadesDia > 0 ? totalDia / unidadesDia : 0

    console.log(`Total vendido : ${formatoCOP(totalDia)}`)
    console.log(`Unidades      : ${unidadesDia}`)
    console.log(`Ticket prom.  : ${formatoCOP(ticketDia)}`)
}
function ejecutarReporte() {
    console.time("tiempo_total_reporte")

    const arg = process.argv[2]
    const n = arg ? Number(arg) : null
    const ventas = n && Number.isInteger(n) && n > 0 ? generarVentas(n) : ventasDia1
    const origen = n && Number.isInteger(n) && n > 0 ? `Generador (${n} ventas)` : "Día 1 (datos.js)"
    console.log("==================================================")
    console.log("        REPORTE DE NEGOCIO - CAFE ORIGEN (v1.0 )   ")
    console.log("==================================================")

    const totalGeneral = totalVendido(ventas)
    const unidadesGenerales = unidadesVendidas(ventas)
    const mayorVenta = ventaMayor(ventas)

    console.log("\n1. RESUMEN GENERAL")
    console.log("-".repeat(45))
    console.log(`Total vendido     : ${formatoCOP(totalGeneral)}`)
    console.log(`Unidades vendidas : ${unidadesGenerales}`)
    if (mayorVenta) {
        console.log(
            `Venta mayor       : #${mayorVenta.id} - ${mayorVenta.producto} (${mayorVenta.ciudad}) - ${formatoCOP(mayorVenta.cantidad * mayorVenta.precio)}`
        )
    }
    const porCiudad = totalPorCiudad(ventas)
    const tablaCiudades = Object.entries(porCiudad).map(([ciudad, total]) => ({
        Ciudad: ciudad,
        "Total vendido": formatoCOP(total)
    }))

    console.log("\n2. VENTAS POR CIUDAD")
    console.table(tablaCiudades)

    const porProducto = unidadesPorProducto(ventas)
    const tablaUnidades = Object.entries(porProducto).map(([producto, unidades]) => ({
        Producto: producto,
        Unidades: unidades
    }))

    console.log("\n3. UNIDADES POR PRODUCTO")
    console.table(tablaUnidades)


    const top3 = topProductosPorValor(ventas, 3).map((item, idx) => ({
        Puesto: idx + 1,
        Producto: item.producto,
        "Valor generado": formatoCOP(item.totalGenerado)
    }))
    console.log("\n4. TOP 3 DE PRODUCTOS POR VALOR");
    console.table(top3);
    imprimirResumenDia(ventas, "RESUMEN DIA CON VENTAS", ventas[0] ? ventas[0].fecha : "2026-09-01")
    imprimirResumenDia(ventas, "RESUMEN DIA SIN VENTAS", "2026-09-10")

    const recurrentes = clientesRecurrentesSet(ventas)
    console.log("\n5. CLIENTES RECURRENTES (O(n) con Set)")
    console.log("-".repeat(45))
    console.log(`Total de recurrentes: ${recurrentes.length}`)
    console.log(recurrentes.length > 20 ? `${recurrentes.slice(0, 20).join(", ")} ...` : recurrentes)


    const estrellas = productoEstrellaPorCiudad(ventas)
    const tablaEstrellas = Object.entries(estrellas).map(([ciudad, producto]) => ({
        Ciudad: ciudad,
        "Producto estrella": producto
    }))

    console.log("\n6. PRODUCTO ESTRELLA POR CIUDAD")
    console.table(tablaEstrellas)

    const combo = comboRegalo(catalogo, 87000)
    console.log("\n7. COMBO DE REGALO SUGERIDO ($ 87.000)")
    console.log("-".repeat(45))
    console.log(combo ? combo.map((p) => `${p.producto} (${formatoCOP(p.precio)})`).join(" + ") : "Sin combinación")

    const clienteCupon = primerClienteUnico(ventas)
    console.log("\n8. CLIENTE PARA CUPÓN (COMPRA ÚNICA)")
    console.log("-".repeat(45))
    console.log(clienteCupon || "Ninguno")

    const seriesDiarias = ventas.map((v) => v.cantidad * v.precio)
    const k = Math.min(7, seriesDiarias.length)
    const mejorSem = mejorSemana(seriesDiarias, k)
    console.log("\n9. MEJOR SEMANA (VENTANA DESLIZANTE)")
    console.log("-".repeat(45))
    console.log(mejorSem ? `Inicia en registro #${mejorSem.diaInicio} | Total: ${formatoCOP(mejorSem.total)}` : "N/A")

    console.timeEnd("tiempo_total_reporte")


}

ejecutarReporte()

