const PRODUCTOS = [
    { producto: "Origen Huila 500 g", precio: 42000 },
    { producto: "Origen Nariño 250 g", precio: 26000 },
    { producto: "Prensa francesa", precio: 95000 },
    { producto: "Origen Sierra 500 g", precio: 45000 },
    { producto: "Molino manual", precio: 120000 }
]

const CIUDADES = ["Medellín", "Bogotá", "Bogotá ", "medellín", "Cali", "Pereira"]

function generarVentas(n) {
    const ventasGeneradas = []
    const totalClientes = Math.max(1, Math.floor(n / 3))

    for (let i = 0; i < n; i++) {
        const itemProducto = PRODUCTOS[Math.floor(Math.random() * PRODUCTOS.length)]
        const ciudad = CIUDADES[Math.floor(Math.random() * CIUDADES.length)]
        const numeroCliente = Math.floor(Math.random() * totalClientes) + 1
        const cliente = `C${String(numeroCliente).padStart(2, "0")}`
        const cantidad = Math.floor(Math.random() * 5) + 1
        const dia = String((i % 28) + 1).padStart(2, "0")

        ventasGeneradas.push({
            id: i + 1,
            fecha: `2026-09-${dia}`,
            cliente,
            producto: itemProducto.producto,
            ciudad,
            cantidad,
            precio: itemProducto.precio
        }
        )
    }

    return ventasGeneradas;
}

module.exports = { generarVentas };