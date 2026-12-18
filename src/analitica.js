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

function totalPorCiudad(ventas) {
    const etiquetasCiudad = {
        medellin: "Medellín",
        bogota: "Bogotá",
        cali: "Cali",
        pereira: "Pereira"
    }
    return ventas.reduce((diccionario, venta) => {
        const clave = normalizarCiudad(venta.ciudad)
        if (!clave) return diccionario

        const nombreCiudad = etiquetasCiudad[clave] || venta.ciudad.trim();
        diccionario[nombreCiudad] = (diccionario[nombreCiudad] || 0) + valorVenta(venta);
        return diccionario;
    }, {});
}


function unidadesPorProducto(ventas) {
    return ventas.reduce((diccionario, venta) => {
        if (!venta || !venta.producto) return diccionario

        diccionario[venta.producto] = (diccionario[venta.producto] || 0) + venta.cantidad
        return diccionario
    }, {})
}

function topProductosPorValor(ventas,k){
    const totalesPorProducto = ventas.reduce((diccionario,venta) => {
        if (!venta || !venta.producto) return diccionario
        diccionario[venta.producto] = (diccionario[venta.producto] || 0) + valorVenta(venta)
        return diccionario
    },{})
    const entradasOrdenadas = [...Object.entries(totalesPorProducto)].sort(
        (a,b) => b[1] - a[1]
    )
   return entradasOrdenadas
        .slice(0, k)
        .map(([producto, totalGenerado]) => ({ producto, totalGenerado }))
}
function ventasDelDia(ventas,fecha){
    if(!Array.isArray(ventas)) return []
    const fechaBuscada = String(fecha || "").trim()
    return ventas.filter((venta) => String(venta.fecha || "").trim() === fechaBuscada)
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }
    return recurrentes;
}

function normalizarTextoCiudad(ciudad){
    return String(ciudad || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function totalCiudadCadena(ventas,ciudad){
    const ciudadBuscada = normalizarTextoCiudad(ciudad)

    return ventas
    .map((venta) => ({
    ciudadNormalizada: normalizarTextoCiudad(venta && venta.ciudad),
    cantidad: venta && typeof venta.cantidad === "number" ? venta.cantidad : 0,
    precio : venta && typeof venta.precio === "number" ? venta.precio : 0      
    } ))
    .filter((item) => item.ciudadNormalizada === ciudadBuscada)
    .map((item) => item.cantidad * item.precio)
    .reduce((acumulador,valor) => acumulador + valor, 0)

}
function totalCiudadUnaPasada(ventas,ciudad){
    const ciudadBuscada = normalizarTextoCiudad(ciudad)
    let total = 0

    for(const venta of ventas){
        if(!venta) continue
        if(normalizarTextoCiudad(venta.ciudad) === ciudadBuscada){
            const cantidad = typeof venta.cantidad === "number" ? venta.cantidad : 0
            const precio = typeof venta.cantidad === "number" ? venta.precio : 0
        total += cantidad * precio
        }
    }
    return total
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set()

    if (!Array.isArray(ventas)) {
        return []
    }

    for (const venta of ventas) {
        if (!venta || !venta.cliente) continue;
        const cliente = venta.cliente

        if (vistos.has(cliente)) {
            recurrentes.add(cliente)
        } else {
            vistos.add(cliente)
        }
    }

    if (recurrentes.size === 0) {
        return []
    }

    return Array.from(recurrentes)
}

function comprasPorCliente(ventas) {
    const conteo = new Map()

    if (!Array.isArray(ventas)) {
        return conteo
    }

    for (const venta of ventas) {
        if (!venta || !venta.cliente) continue
        const cliente = venta.cliente
        const actual = conteo.has(cliente) ? conteo.get(cliente) : 0
        conteo.set(cliente, actual + 1)
    }

    return conteo
}


module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente
};


