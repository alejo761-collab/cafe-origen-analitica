const { generarVentas } = require("./generador")

function normalizarCiudad(ciudad) {
    return String(ciudad || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
}

function primeraVentaC(ventas, contador) {
    contador.operaciones += 1
    if (!Array.isArray(ventas) || ventas.length === 0) return null
    return ventas[0]
}

function totalVendidoC(ventas, contador) {
    let total = 0;
    for (const venta of ventas) {
        contador.operaciones += 1;
        total += venta.cantidad * venta.precio
    }
    return total;
}

function ventaMayorC(ventas, contador) {
    let mayor = null;
    for (const venta of ventas) {
        contador.operaciones += 1
        const valorActual = venta.cantidad * venta.precio
        const valorMayor = mayor === null ? -Infinity : mayor.cantidad * mayor.precio

        contador.operaciones += 1
        if (mayor === null || valorActual > valorMayor) {
            mayor = venta
        }
    }
    return mayor;
}

function totalPorCiudadC(ventas, contador) {
    const etiquetasCiudad = {
        medellin: "Medellín",
        bogota: "Bogotá",
        cali: "Cali",
        pereira: "Pereira"
    };
    const diccionario = {}

    for (const venta of ventas) {
        contador.operaciones += 1
        const clave = normalizarCiudad(venta.ciudad);
        const nombre = etiquetasCiudad[clave] || venta.ciudad.trim()

        contador.operaciones += 1
        if (!diccionario[nombre]) {
            diccionario[nombre] = 0
        }
        diccionario[nombre] += venta.cantidad * venta.precio
    }

    return diccionario
}

function medirTamano(n) {
    const dataset = generarVentas(n);

    const cPrimera = { operaciones: 0 };
    primeraVentaC(dataset, cPrimera);

    const cTotal = { operaciones: 0 };
    totalVendidoC(dataset, cTotal);

    const cMayor = { operaciones: 0 };
    ventaMayorC(dataset, cMayor);

    const cCiudad = { operaciones: 0 };
    totalPorCiudadC(dataset, cCiudad);

    return {
        n,
        primeraVenta: cPrimera.operaciones,
        totalVendido: cTotal.operaciones,
        ventaMayor: cMayor.operaciones,
        totalPorCiudad: cCiudad.operaciones
    };
}

const tamanios = [100, 1000, 10000, 100000]
const resultados = tamanios.map(medirTamano)

console.table(resultados)