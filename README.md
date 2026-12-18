# Cafe Origen Analitica (v0.1)

Motor de analítica de ventas en Node.js para explorar registros, comparar funciones con ciclos frente a métodos de arreglo, generar un reporte de negocio por consola y documentar decisiones y depuración en la bitácora.

## Estructura del proyecto

- `datos.js` arreglo de ventas con `id`, `fecha`, `cliente`, `producto`, `ciudad`, `cantidad` y `precio`.
- `analitica.js`: funciones de cálculo (`valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`), versiones con métodos (`totalVendidoM`, `unidadesVendidasM`, `ventasPorCiudadM`), agrupaciones/ranking (`totalPorCiudad`, `unidadesPorProducto`, `topProductosPorValor`) y filtro diario (`ventasDelDia`).
- `explorar.js`: inspección inicial de registros y tabla completa por consola.
- `verificar.js`: comprobación de paridad `OK` / `DIFERENTE` entre ciclos y métodos, agrupaciones, top de productos y conservación del orden original de `ventas`.
- `src/reporte.js`: reporte de negocio v0.1 formateado en pesos colombianos (`es-CO`) con resumen general, ciudades, unidades por producto, top 3 y resumen diario (con ventas y sin ventas).
- `bitacora.md`: diccionario de datos, casos borde, pseudocódigo, tablas de traza, preguntas sobre colecciones y depuración de errores.

## Cómo ejecutarlo

Ejecuta los comandos desde la raíz del repositorio (`cafe-origen-analitica`):

```bash
# 1. Reporte de negocio v0.1 (salida principal para gerencia)
node src/reporte.js

# 2. Verificación de ciclos vs. métodos de arreglo
node verificar.js

# 3. Exploración rápida de datos
node explorar.js

# 4. Pruebas directas del módulo (si están protegidas con require.main === module)
node analitica.js