const ventas = require("./datos")
function valorVenta(venta) {
    if (!venta || typeof venta.cantidad !== "number" || typeof venta.precio !== "number") {
        return 0;
    }
    return venta.cantidad * venta.precio

}
function totalVendido(ventas) {
    let total = 0
    for (const venta of ventas) {
        total += valorVenta(venta)
    }
    return total
}
function unidadesVendidas(ventas) {
    let unidades = 0
    for (const u of ventas) {
        unidades += u.cantidad;
    }
    return unidades

}
function ventaMayor(ventas) {
    let mayor = null;

    for (const venta of ventas) {
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;

        }
    }
    return mayor


}
function ticketPromedio(ventas) {

    let total = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += totalVendido(ventas) / unidadesVendidas(ventas)
        }
    }
    return total
}

function ventasPorCiudad(ventas, ciudad) {
    let total = 0
    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === ciudad.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")) {
            total += valorVenta(venta);
        }
    }
    return total;
}


const arregloVacio = [];
const arrayUnElemento = [{ ciudad: "Latveria" }]
const arrayConDatos = ventas

console.log("<===== valorVenta =====>")

console.log(valorVenta(arregloVacio))
console.log(valorVenta(arrayUnElemento))
console.log(valorVenta(arrayConDatos[0]))

console.log("<===== totalVendido =====>")

console.log(totalVendido(arregloVacio))
console.log(totalVendido(arrayUnElemento))
console.log(totalVendido(arrayConDatos))

console.log("<===== unidadesVendidas =====>")

console.log(unidadesVendidas(arregloVacio))
console.log(unidadesVendidas(arrayUnElemento))
console.log(unidadesVendidas(arrayConDatos))

console.log("<===== ventaMayor =====>")

console.log(ventaMayor(arregloVacio))
console.log(ventaMayor(arrayUnElemento))
console.log(ventaMayor(arrayConDatos))

console.log("<===== ticketPromedio =====>")

console.log(ticketPromedio(arregloVacio))
console.log(ticketPromedio(arrayUnElemento))
console.log(ticketPromedio(arrayConDatos))

console.log("<=====ventasPorCiudad=====>")

console.log(ventasPorCiudad(arregloVacio, "Medellin"))
console.log(ventasPorCiudad(arrayUnElemento, "Medellin"))
console.log(ventasPorCiudad(arrayConDatos, "Medellin"))

function normalizarCiudad(ciudad) {
    return String(ciudad || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function totalVendidoM(ventas) {
    return ventas
        .map((venta) => valorVenta(venta))
        .reduce((acumulador, valor) => acumulador + valor, 0);
}
function unidadesVendidasM(ventas) {
    return ventas
        .map((venta) => venta.cantidad)
        .reduce((acumulador, cantidad) => acumulador + cantidad, 0);

}
function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = normalizarCiudad(ciudad);
    return ventas
        .filter((venta) => normalizarCiudad(venta.ciudad) === ciudadBuscada)
        .map((venta) => valorVenta(venta))
        .reduce((acumulador, valor) => acumulador + valor, 0);
}
