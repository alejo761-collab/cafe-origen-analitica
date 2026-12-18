const ventas = require("./datos")
const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ventasPorCiudad,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica")

function formatoCOP(valor) {
    const numero = Number(valor)
    if (!Number.isFinite(numero)) return "$ 0"
    return `$ ${numero.toLocaleString("es-CO")} `
}
function imprimirResumenDia(titulo, fecha) {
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
    console.log("==================================================")
    console.log("        REPORTE DE NEGOCIO - CAFE ORIGEN (v0.1)   ")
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
    imprimirResumenDia("RESUMEN DIA CON VENTAS", "2026-09-01")
    imprimirResumenDia("RESUMEN DIA SIN VENTAS", "2026-09-10")
}

ejecutarReporte()

