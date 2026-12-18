# Bitacora sobre cafe-origen-analitica

## Dia 1

### Diccionario de datos 

| Propiedad | Tipo | Significado |
|:----------|:------|:-----------|
|`id`|`number`| Es un identificador unico|
|`fecha`|`string`| Es un tipo de texto que indica la fecha del pedido|
|`cliente`|`string`| Muestra el identificador de cada cliente |
|`producto`|`string`| Muestra el tipo de producto que pidieron los clientes|
|`ciudad`|`strings`| Ciudad a donde va el producto o ciudad de la que sale el producto|
|`cantidad`|`number`|Muestra la cantidad de producto que pidio el cliente|
|`precio`|`number`| Muestra el precio que tiene cada producto|


### Casos borde detectados

### caso 1: **me fije que en la propiedad `producto` hay algunos que no tienen el peso**

### caso 2: **en la propiedad `ciudades`, se supone que es nombre propio entnces todas deben de estar en MAYÚSCULAS y estan unas si y otras no**

### caso 3: **Yo veo que algunos `precios` no van como de acuerdo a las cantidades osea algunos precios dice que tal cafe vale tanto por una unidad y en otros dice que 2 unidaades de ese mismo vale igual que una unidad**

### caso 4: **Veo que en `cantidades` hay un cliente que se llevo 0 cantidades y se supone que eso literalmente no existe**

### Decisión:

#### para caso 1: **voy a agregarles el peso a los que faltan.**

#### para caso 2: **voy a normalizar los nombres para que  todo lo coja igual.**

#### para caso 3: **organizar los precios para ponerle bien a todos.**

#### para caso 4: **creo que borrare esa compra ya que no esta llevando ninguna cantidad**j

---


### 4. Pseudocódigo de cada indicador

####     4.1 valorVenta(venta)

INICIO valorVenta(venta)
    SI venta no existe O venta.cantidad no es número O venta.precio no es número ENTONCES
        RETORNAR 0
    FIN SI
    RETORNAR venta.cantidad * venta.precio
FIN

* INICIO totalVendido(ventas)
    total <- 0
    PARA cada venta EN ventas HACER
        total <- total + valorVenta(venta)
    FIN PARA
    RETORNAR total
FIN

* INICIO unidadesVendidas(ventas)
    unidades <- 0
    PARA cada venta EN ventas HACER
        SI venta.cantidad es número ENTONCES
            unidades <- unidades + venta.cantidad
        FIN SI
    FIN PARA
    RETORNAR unidades
FIN

* INICIO ventaMayor(ventas)
    mayor <- nulo
    PARA cada venta EN ventas HACER
        SI mayor es nulo O valorVenta(venta) > valorVenta(mayor) ENTONCES
            mayor <- venta
        FIN SI
    FIN PARA
    RETORNAR mayor
FIN

* INICIO ticketPromedio(ventas)
    totalUnidades <- unidadesVendidas(ventas)
    SI totalUnidades es igual a 0 ENTONCES
        RETORNAR 0
    FIN SI
    RETORNAR totalVendido(ventas) / totalUnidades
FIN

* INICIO ventasPorCiudad(ventas, ciudad)
    total <- 0
    ciudadBuscada <- quitarEspaciosYConvertirAMinusculasSinTildes(ciudad)
    PARA cada venta EN ventas HACER
        ciudadVenta <- quitarEspaciosYConvertirAMinusculasSinTildes(venta.ciudad)
        SI ciudadVenta es igual a ciudadBuscada ENTONCES
            total <- total + valorVenta(venta)
        FIN SI
    FIN PARA
    RETORNAR total
FIN

## Verificación manual y resultados de pruebas (`analitica.js` y `datos.js`)


### 1. Traza de `totalVendido(ventas)` con `arrayConDatos`

En `analitica.js`, `valorVenta(venta)` calcula `venta.cantidad * venta.precio` y `totalVendido(ventas)` acumula ese valor en `total` recorriendo `ventas` con `for (const venta of ventas)`.

| Iteración | `id` | `cantidad` | `precio` | `valorVenta(venta)` | `total` antes | `total` después |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Inicio | — | — | — | — | — | `0` |
| 1 | `1` | `2` | `42000` | `84000` | `0` | `84000` |
| 2 | `2` | `1` | `26000` | `26000` | `84000` | `110000` |
| 3 | `3` | `1` | `95000` | `95000` | `110000` | `205000` |
| 4 | `4` | `1` | `42000` | `42000` | `205000` | `247000` |
| 5 | `5` | `3` | `45000` | `135000` | `247000` | `382000` |
| 6 | `6` | `2` | `26000` | `52000` | `382000` | `434000` |
| 7 | `7` | `1` | `120000` | `120000` | `434000` | `554000` |
| 8 | `8` | `0` | `42000` | `0` | `554000` | `554000` |
| 9 | `9` | `2` | `45000` | `90000` | `554000` | `644000` |
| 10 | `10` | `4` | `42000` | `168000` | `644000` | `812000` |
| 11 | `11` | `1` | `95000` | `95000` | `812000` | `907000` |
| 12 | `12` | `3` | `26000` | `78000` | `907000` | `985000` |

- **Cálculo a mano (`arrayConDatos`):** `985000`
- **Salida del programa (`totalVendido(arrayConDatos)`):** `985000`
- **Comprobación:** Coincide con el programa.

---

### 2. Traza de `unidadesVendidas(ventas)` con `arrayConDatos`

En `analitica.js`, `unidadesVendidas(ventas)` recorre `ventas` con `for (const u of ventas)` y suma `u.cantidad` en `unidades`.

| Iteración | `id` | `u.cantidad` | `unidades` antes | `unidades` después |
| :---: | :---: | :---: | :---: | :---: |
| Inicio | — | — | — | `0` |
| 1 | `1` | `2` | `0` | `2` |
| 2 | `2` | `1` | `2` | `3` |
| 3 | `3` | `1` | `3` | `4` |
| 4 | `4` | `1` | `4` | `5` |
| 5 | `5` | `3` | `5` | `8` |
| 6 | `6` | `2` | `8` | `10` |
| 7 | `7` | `1` | `10` | `11` |
| 8 | `8` | `0` | `11` | `11` |
| 9 | `9` | `2` | `11` | `13` |
| 10 | `10` | `4` | `13` | `17` |
| 11 | `11` | `1` | `17` | `18` |
| 12 | `12` | `3` | `18` | `21` |

- **Cálculo a mano (`arrayConDatos`):** `21`
- **Salida del programa (`unidadesVendidas(arrayConDatos)`):** `21`
- **Comprobación:** Coincide con el programa.

### 3. Comportamiento con el arreglo vacío `[]`

| Función | Qué devuelve con `[]` | Motivo |
| :--- | :---: | :--- |
| `valorVenta(venta)` | `0` | Si no recibe un objeto con `cantidad` y `precio` numéricos, retorna `0` para evitar `NaN`. |
| `totalVendido(ventas)` | `0` | No hay ventas que sumar, el acumulado inicial es `0`. |
| `unidadesVendidas(ventas)` | `0` | No hay unidades que sumar, el contador inicial es `0`. |
| `ventaMayor(ventas)` | `null` | No existe ningún objeto de venta que pueda considerarse la mayor|
| `ticketPromedio(ventas)` | `0` | Evita dividir por `0` (lo cual daría `NaN`) cuando no hay unidades vendidas  |
| `ventasPorCiudad(ventas, ciudad)` | `0` | Si no hay ventas para evaluar, el total vendido en esa ciudad es `0`.|

## DIA 3 — Métodos de arreglo, agrupaciones y ranking

### Preguntas sobre colecciones por función

1. **`totalVendidoM(ventas)`**
   - **¿Qué recorro?** El arreglo `ventas`.
   - **¿Qué filtro?** Nada (se evalúan todas las ventas).
   - **¿Qué transformo?** Cada objeto `venta` en su valor monetario mediante `valorVenta(venta)` (`cantidad * precio`).
   - **¿Qué acumulo?** La suma total en dinero (`acumulador + valor`), partiendo desde `0`
   - **¿Cómo agrupo?** No agrupa por categoría; consolida todo en un único valor numérico total

2. **`unidadesVendidasM(ventas)`**
   - **¿Qué recorro?** El arreglo `ventas`.
   - **¿Qué filtro?** Nada (se recorren todos los registros).
   - **¿Qué transformo?** Cada objeto `venta` en su propiedad `venta.cantidad`
   - **¿Qué acumulo?** La cantidad total de unidades vendidas, partiendo desde `0`
   - **¿Cómo agrupo?** No agrupa; resume todas las cantidades en un solo total.

3. **`ventasPorCiudadM(ventas, ciudad)`**
   - **¿Qué recorro?** El arreglo `ventas`.
   - **¿Qué filtro?** Las ventas cuya `venta.ciudad` normalizada (sin espacios extremos, en minúsculas y sin tildes) coincida con `ciudad` normalizada
   - **¿Qué transformo?** Cada venta filtrada en su valor monetario (`valorVenta(venta)`)
   - **¿Qué acumulo?** La suma en dinero de las ventas correspondientes a esa ciudad, iniciando en `0`
   - **¿Cómo agrupo?** Filtra y acumula bajo un único criterio de ciudad solicitada

4. **`totalPorCiudad(ventas)`**
   - **¿Qué recorro?** El arreglo `ventas`.
   - **¿Qué filtro?** Descarta registros sin nombre de ciudad válido; los demás entran al cálculo
   - **¿Qué transformo?** Cada venta en su clave normalizada de ciudad y su valor monetario (`valorVenta(venta)`)
   - **¿Qué acumulo?** El total vendido en dinero por cada ciudad dentro de un objeto diccionario (`{}`)
   - **¿Cómo agrupo?** Usando un objeto diccionario indexado por el nombre canónico de la ciudad (por ejemplo `"Medellín"`, `"Bogotá"`, `"Cali"`, `"Pereira"`), sumando en la misma clave variantes como `"Bogotá"` y `"Bogotá "` o `"Medellín"` y `"medellín"`

5. **`unidadesPorProducto(ventas)`**
   - **¿Qué recorro?** El arreglo `ventas`.
   - **¿Qué filtro?** Ignora elementos sin `venta.producto`; toma el resto.
   - **¿Qué transformo?** Cada venta en el par clave-valor formado por `venta.producto` y `venta.cantidad`.
   - **¿Qué acumulo?** Las unidades vendias de cada producto en un objeto diccionario (`{}`).
   - **¿Cómo agrupo?** Usando un objeto diccionario donde cada `venta.producto` actúa como clave y acumula su `venta.cantidad`.

6. **`topProductosPorValor(ventas, k)`**
   - **¿Qué recorro?** Primero `ventas` para sumar el valor por producto, luego las entradas (`Object.entries`) para ordenar y finalmente los primeros `k` elementos
   - **¿Qué filtro?** Ignora entradas sin `venta.producto` y luego recorta con `.slice(0, k)` para quedarnos con los `k` primeros.
   - **¿Qué transformo?** Primero acumulo `{ [producto]: totalGenerado }`, luego convierto a arreglo con `[...Object.entries(...)]` y al final mapeo los `k` mejores a objetos `{ producto, totalGenerado }`
   - **¿Qué acumulo?** El ingreso total (`valorVenta(venta)`) generado por cada producto
   - **¿Cómo agrupo?** Primero agrupo el dinero total por `venta.producto` en un objeto diccionario, copio el arreglo de entradas con el operador de propagación (`...`), ordeno de mayor a menor con `.sort((a, b) => b[1] - a[1])` sin mutar `ventas` y tomo `k` con `.slice(0, k)`


   ## Depuración de errores reportados (v0.1)

### Error 1: "Bogotá aparecía dos veces"

- **Síntoma:** Al listar las ventas por ciudad en una versión preliminar, `"Bogotá"` se mostraba duplicada en lugar de un solo grupo
- **Entrada que lo produce:** Registros con espacios, mayúsculas o tildes variables en `ciudad` (por ejemplo `"Bogotá"` y `"Bogotá "` o `"Medellín"` y `"medellín"`)
- **Hipótesis:** La agrupación o comparación usaba `venta.ciudad` sin normalizar (`trim`, minúsculas y sin tildes), creando claves distintas
- **Prueba realizada:** Se revisó `totalPorCiudad(ventas)` con `datos.js` (donde `"Medellín"` y `"medellín"` conviven y se prueban variantes con espacio). Al ejecutar `node src/reporte.js`, `Object.entries(totalPorCiudad(ventas))` muestra cuatro ciudades sin duplicados (`Medellín`, `Bogotá`, `Cali`, `Pereira`)
- **Causa:** Ausencia de normalización de cadenas al generar o consultar las claves de ciudad
- **Corrección:** Normalizar con `normalizarCiudad` (`.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")`) y mapear a la etiqueta canónica antes de acumular.

### Error 2: "El ticket promedio daba NaN cuando filtraba un día sin ventas"

- **Síntoma:** Al consultar el ticket promedio de una fecha sin registros, el resultado era `NaN`.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-10")` (retorna `[]`), seguida de una división `total / unidades` cuando `unidades === 0`.
- **Hipótesis:** Dividir `0 / 0` en JavaScript produce `NaN` cuando no hay ventas en el día filtrado
- **Prueba realizada:** Se ejecutó `node src/reporte.js` con `"2026-09-01"` (día con ventas) y `"2026-09-10"` (día sin ventas). En `"2026-09-10"` se imprime `"Sin ventas registradas para este día."`, `Total vendido : $ 0`, `Unidades      : 0` y `Ticket prom.  : $ 0`, sin `NaN` ni `undefined`
- **Causa:** Falta de verificación de arreglo vacío / división por cero al calcular el promedio diario.
- **Corrección:** Validar `ventasDialength === 0` y `unidadesDia > 0` antes de dividir, devolviendo `0` (`$ 0`) cuando no hay ventas.
---

## DIA 2

### Medición de crecimiento (Predicción previa)

Si `n` se multiplica por 10:

- **`primeraVenta(ventas)`:** se multiplica por **1** (no crece; acceso directo por índice `ventas[0]`)
- **`totalVendido(ventas)`:** se multiplica aproximadamente por **10** (recorre el arreglo una vez)
- **`ventaMayor(ventas)`:** se multiplica aproximadamente por **10** (visita cada elemento y compara con el máximo actual)
- **`totalPorCiudad(ventas)`:** se multiplica aproximadamente por **10** (visita cada elemento, normaliza/agrupa en diccionario y acumula)

### Comparación con resultados y clasificación Big O

- **`primeraVenta` — O(1):**
  - *Justificación por código:* accede directamente a `ventas[0]` sin ciclos
  - *Justificación por números:* se mantiene en `1` operación para `n = 100, 1.000, 10.000` y `100.000` (factor de crecimiento `1x`)
- **`totalVendido` — O(n):**
  - *Justificación por código:* un único ciclo `for...of` que visita cada venta una vez
  - *Justificación por números:* crece ~`10x` al multiplicar `n` por 10 (`n` operaciones)
- **`ventaMayor` — O(n):**
  - *Justificación por código:* un único ciclo `for...of` con una comparación por elemento
  - *Justificación por números:* crece ~`10x` al multiplicar `n` por 10 (`~2n` operaciones)
- **`totalPorCiudad` — O(n):**
  - *Justificación por código:* un único ciclo `for...of` que normaliza la clave y acumula en un objeto diccionario en tiempo promedio constante
  - *Justificación por números:* crece ~`10x` al multiplicar `n` por 10 (`~2n` operaciones)