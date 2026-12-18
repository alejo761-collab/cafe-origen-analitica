# Rendimiento del motor — Café Origen (`v0.2`)

Documento técnico de referencia para integración con el marketplace. Resume el comportamiento temporal y espacial de las funciones de `analitica.js` con evidencia de ejecución, sin modificar la lógica actual del motor.

## Tabla de funciones del motor

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación (basada en el código) | Evidencia (10.000 ventas / medición) |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `valorVenta(venta)` | Calcula `cantidad * precio` si ambos son números válidos; si no, `0`. | $O(1)$ | $O(1)$ | Acceso directo a propiedades y multiplicación escalar sin ciclos ni estructuras auxiliares.|
| `totalVendido(ventas)` | Suma el valor de todas las ventas con `for...of` y `valorVenta`. | $O(n)$ | $O(1)$ | Un ciclo sobre `ventas` acumulando en `total` (en `src/medir.js`, `totalVendidoC` cuenta ~`n` visitas). | 
| `unidadesVendidas(ventas)` | Suma `u.cantidad` de todas las ventas con `for...of`. | $O(n)$ | $O(1)$ | Un recorrido lineal con un acumulador numérico. | Lineal (~10x al multiplicar `n` por 10) |
| `ventaMayor(ventas)` | Retorna el registro con mayor `valorVenta` (o `null` si está vacío). | $O(n)$ | $O(1)$ | Un ciclo comparando el máximo actual (`mayor`); en `src/medir.js`, `ventaMayorC` suma visita + comparació
| `ticketPromedio(ventas)` | Calcula promedio por venta con cantidad positiva (nota: implementación actual acumula el cociente por fila). | $O(n)$ | $O(1)$ | Recorre `ventas` una vez con `for...of` usando variables escalares. | Lineal en recorridos (revisar lógica de negocio en mantenimiento futuro) |
| `ventasPorCiudad(ventas, ciudad)` | Suma las ventas cuya `ciudad` normalizada coincide con `ciudad`. | $O(n)$ | $O(1)$ | Un ciclo con normalización de cadenas y acumulador escalar `total`. | Lineal (~10x al multiplicar `n` por 10) |
| `totalVendidoM(ventas)` | Versión con `map` + `reduce` del total vendido. | $O(n)$ | $O(n)$ | Dos pasos sobre `ventas`; `map` crea un arreglo intermedio de longitudes proporcionales a `n`. | Lineal con asignación temporal |
| `unidadesVendidasM(ventas)` | Versión con `map` + `reduce` de unidades vendidas. | $O(n)$ | $O(n)$ | `map` genera arreglo intermedio de cantidades y `reduce` acumula. | Lineal con asignación temporal |
| `ventasPorCiudadM(ventas, ciudad)` | Filtra por ciudad normalizada, mapea valor y reduce. | $O(n)$ | $O(n)$ | Tres etapas encadenadas (`filter`, `map`, `reduce`) con arreglos intermedios. | Lineal con asignación temporal |
| `totalPorCiudad(ventas)` | Agrupa totales en dinero por ciudad normalizada usando `reduce`. | $O(n)$ | $O(k)$ *(peor caso $O(n)$)* | Un `reduce` con diccionario `etiquetasCiudad` y acumulador por clave; en `src/medir.js` se instrumenta `totalPorCiudadC`. | `[completar con tu medición de src/medir.js]` |
| `unidadesPorProducto(ventas)` | Agrupa unidades vendidas por `producto` con `reduce`. | $O(n)$ | $O(p)$ *(peor caso $O(n)$)* | Un `reduce` acumulando en un objeto diccionario por nombre de producto. | Lineal en tiempo; memoria según productos distintos |
| `topProductosPorValor(ventas, k)` | Agrupa ingresos por producto, ordena de mayor a menor y toma `k`. | $O(n + p \log p)$ | $O(p)$ *(peor caso $O(n)$)* | Diccionario por producto + `Object.entries` + copia con `...` + `sort` + `slice(0, k)`. | Lineal en `n` para agrupar; ordenamiento depende de `p` |
| `ventasDelDia(ventas, fecha)` | Filtra las ventas que coinciden con `fecha`. | $O(n)$ | $O(n)$ | `filter` recorre todo el arreglo y devuelve un nuevo arreglo (hasta `n` elementos). | Lineal en tiempo y espacio en peor caso |
| `clientesRecurrentes(ventas)` | Devuelve clientes con más de una compra usando dos `for` y `includes`. | $O(n^2)$ *(con `includes` hasta $O(n^3)$ en peor caso)* | $O(u)$ *(peor caso $O(n)$)* | Ciclos anidados `i` y `j` sobre `ventas`, más búsqueda lineal `recurrentes.includes(...)` en cada coincidencia. | `[completar con console.timeEnd de src/medir_recurrentes.js]` |
| `totalCiudadCadena(ventas, ciudad)` | Calcula total de ciudad encadenando `map` → `filter` → `map` → `reduce`. | $O(n)$ | $O(n)$ | Cuatro recorridos (`O(4n)` simplificado) y tres arreglos intermedios. | `[completar con medición de 10.000 ventas]` |
| `totalCiudadUnaPasada(ventas, ciudad)` | Calcula total de ciudad en un solo `for...of` sin arreglos intermedios. | $O(n)$ | $O(1)$ | Un solo ciclo y acumulador `total` (requiere corregir `venta.precio` y `total +=` al implementar). | `[completar con medición de 10.000 ventas]` |

## Proyección

Estimaciones para **1.000.000 de ventas** a partir de las mediciones reales (cuando no se ejecuta el millón directamente, se escala por el factor correspondiente):

- **Funciones lineales $O(n)$ (ej. `totalVendido`, `ventaMayor`, `totalPorCiudad`, `totalCiudadUnaPasada`):** al escalar de `10.000` a `1.000.000` (factor `100x`), el tiempo proyectado es `~100 × T_10000` (`[completar con tu cálculo]`).
- **Cadena de métodos `totalCiudadCadena`:** misma tasa asintótica $O(n)$ (`~100 × T_10000`), pero con mayor constante de tiempo y pico de memoria por arreglos intermedios (`[completar con tu cálculo]`).
- **Reportes compuestos de resumen/agrupación:** dominados por el tramo más lento del pipeline; si incluyen `clientesRecurrentes`, dejan de ser lineales.
- **`clientesRecurrentes` ($O(n^2)$ / costo oculto de `includes`):** a partir de tu última medición real `T_base` (por ejemplo `n = 16.000`, factor `1.000.000 / 16.000 = 62,5`), la proyección cuadrática es `T_base × (62,5)^2 = T_base × 3.906,25` (`[completar con tu cálculo en segundos/minutos]`).

## Riesgos

Ordenados de **mayor a menor riesgo** al crecer el volumen de datos. **Criterio:** impacto en latencia bajo crecimiento no lineal/constante alto, presión de memoria por asignaciones intermedias y probabilidad de bloqueo en el hilo de Node.js.

1. **`clientesRecurrentes`** — Crecimiento cuadrático (y peor caso con `includes` dentro de bucles anidados); es el principal candidato a congelar el reporte anual.
2. **`topProductosPorValor`** — Combina agregación sobre `n` con ordenamiento (`sort`) y copias de arreglos/entradas.
3. **`totalCiudadCadena` y funciones `*M` (`totalVendidoM`, `unidadesVendidasM`, `ventasPorCiudadM`)** — Tiempo lineal pero con múltiples pasadas y arreglos intermedios que elevan el uso de RAM y el *garbage collector*.
4. **`ventasDelDia`** — Escala linealmente en tiempo y puede asignar hasta $O(n)$ en memoria si todas las ventas comparten fecha.
5. **`totalPorCiudad` y `unidadesPorProducto`** — Tiempo $O(n)$; memoria acotada por cardinalidad de ciudades/productos (riesgo moderado si la cardinalidad crece).
6. **Indicadores de una pasada (`totalVendido`, `unidadesVendidas`, `ventaMayor`, `ventasPorCiudad`, `totalCiudadUnaPasada`)** — Crecimiento predecible $O(n)$ y memoria $O(1)$.
7. **`ticketPromedio`** — Complejidad de recorrido $O(n)$ y memoria $O(1)$ (riesgo funcional/numérico por su fórmula actual si se usa en reportes).
8. **`valorVenta`** — Riesgo mínimo ($O(1)$ en tiempo y espacio).

## Plan de optimización

Objetivo: **`clientesRecurrentes`** (mayor riesgo). *No se implementa en esta versión.*

- **Trabajo que se repite:** por cada par `(i, j)` con el mismo `cliente`, se vuelve a escanear el arreglo `recurrentes` mediante `includes` para comprobar si ya fue registrado; además, se revisan todos los pares cruzados aunque ya se sepa que el cliente apareció antes.
- **Información que se podría guardar para no buscarla de nuevo:**
  - Un `Map` o contador (`conteoPorCliente`) con la cantidad de compras por `cliente` en un solo recorrido (o un `Set` de `vistos` y otro `Set` de `recurrentes` para consultas/inserciones en tiempo amortizado constante).
  - Con esa estructura se evita el segundo ciclo anidado y la búsqueda lineal de `includes`, reduciendo el trabajo de cuadrático/cúbico en peor caso a lineal en el número de ventas.


  ## Comparación v0.1 vs. v1.0

Medición del comando completo (`node src/reporte.js <n>` en v1.0 frente al flujo base de v0.1 sin optimizaciones de recurrencia):

| Escenario (`n`) | Tiempo v0.1 | Tiempo v1.0 | Mejora / Observación |
| :--- | :---: | :---: | :--- |
| `10.000` | `[completar medición real]` | `[completar medición real]` | Se elimina el cuello cuadrático de `clientesRecurrentes` y se unifica en una sola ejecución. |
| `100.000` | `[no viable / minutos o bloqueado]` | `[completar medición real, < 5 s]` | Cumple el SLA del marketplace (< 5 s) con `Set`/`Map` $O(n)$ y ventana deslizante $O(n)$. |