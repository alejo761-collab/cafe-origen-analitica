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


  ---

## Diagnóstico de `clientesRecurrentes` (ciclos anidados y costo oculto)

### 1. Verificación con datos del Día 1
- **Salida obtenida:** `["C01", "C02", "C03"]`.
- **Estado:** Correcta.

### 2. Traza con un arreglo de 5 ventas
Supongamos `ventas = [C01, C02, C01, C03, C02]` (`n = 5`):
- `i = 0` (`C01`): compara `j = 1, 2, 3, 4` → **4 comparaciones** (coincide en `j = 2`, agrega `C01`).
- `i = 1` (`C02`): compara `j = 2, 3, 4` → **3 comparaciones** (coincide en `j = 4`, agrega `C02`).
- `i = 2` (`C01`): compara `j = 3, 4` → **2 comparaciones**.
- `i = 3` (`C03`): compara `j = 4` → **1 comparación**.
- `i = 4`: no hay `j > 4` → **0 comparaciones**.
- **Total de comparaciones para `n = 5`:** `4 + 3 + 2 + 1 = 10`.
- **Generalización para `n` ventas:** $\frac{n(n - 1)}{2}$ comparaciones de pares `(i, j)`.

### 3. Medición de tiempos reales
| `n` | Tiempo medido (`console.timeEnd`) | 
| :---: | :---: |
| `1.000` | *5.62ms* |
| `2.000` | *17.57ms* | 
| `4.000` | *67.78ms* | 
| `8.000` | *285.14ms* | 
| `16.000` | *984.8ms* | 

### 4. Análisis de duplicación y complejidad $O(n^2)$
Cuando `n` se duplica, la cantidad de pares crece aproximadamente por $2^2 = 4$, por lo que el tiempo se multiplica cerca de **4 veces**. Eso corresponde a un crecimiento cuadrático $O(n^2)$.

### 5. Estimaciones para 100.000 y 1.000.000 de ventas
A partir de tu última medición real $T_{16000}$:
- **Para `100.000` ventas** ($\text{factor} = \frac{100000}{16000} = 6.25$):
  $$T_{100000} \approx T_{16000} \times (6.25)^2 = T_{16000} \times 39.0625$$
  *(Ejecutar solo si el resultado es menor a 120 segundos / 2 minutos).*
- **Para `1.000.000` de ventas** ($\text{factor} = \frac{1000000}{16000} = 62.5$):
  $$T_{1000000} \approx T_{16000} \times (62.5)^2 = T_{16000} \times 3906.25$$

### 6. Costo oculto de `recurrentes.includes(ventas[i].cliente)`
`Array.prototype.includes` no es instantáneo: recorre secuencialmente el arreglo `recurrentes` hasta encontrar el elemento o llegar al final. En el peor caso (cuando hay muchos clientes distintos que no están aún en `recurrentes`), cada coincidencia suma un recorrido extra de tamaño $O(k)$ (hasta $O(n)$), multiplicando aún más el trabajo efectivo dentro del ciclo anidado.

### 7. Conclusión para la gerente
El reporte de clientes recurrentes no está fallando; el problema es que revisa las ventas comparando cada compra contra todas las demás de forma cruzada. Con unas pocas ventas eso es instantáneo, pero cuando el historial crece a miles o cientos de miles de registros, el esfuerzo se dispara de golpe y el sistema parece congelarse durante minutos.


## Complejidad temporal y espacial: cadena de métodos vs. una pasada

### 1. Comparación de recorridos y arreglos intermedios

| Función | Recorridos completos | Arreglos intermedios creados | Tiempo (Big O) | Espacio adicional (Big O) |
| :--- | :---: | :---: | :---: | :---: |
| `totalCiudadCadena` | **4** (`map`, `filter`, `map`, `reduce`) | **3** (salida de `map` 1, `filter` y `map` 2) | $O(n)$ | $O(n)$ |
| `totalCiudadUnaPasada` | **1** (`for...of`) | **0** | $O(n)$ | $O(1)$ |

### 2. ¿Por qué $O(4n)$ se simplifica a $O(n)$?
En notación Big O se describe la **tasa de crecimiento asintótica**, no el conteo exacto de instrucciones. Las reglas de simplificación eliminan factores constantes multiplicativos ($c \cdot n \rightarrow O(n)$) porque, cuando $n$ crece mucho, la forma de la curva sigue siendo lineal. Aunque `totalCiudadCadena` haga 4 pasadas y asigne memoria temporal en el camino, su tiempo sigue escalando de forma proporcional a $n$ (con mayor constante y presión sobre el recolector de basura).

### 3. Complejidad espacial de las funciones del motor

| Función | Espacio adicional | Justificación |
| :--- | :---: | :--- |
| `valorVenta` | $O(1)$ | Solo opera con propiedades escalares de una venta. |
| `primeraVenta` | $O(1)$ | Acceso directo por índice sin estructuras auxiliares. |
| `totalVendido` / `totalVendidoM` | $O(1)$ en ciclo / $O(n)$ si `map` crea arreglo previo | El acumulador es escalar; un `map` previo duplica temporalmente el tamaño. |
| `unidadesVendidas` / `unidadesVendidasM` | $O(1)$ en ciclo / $O(n)$ si `map` crea arreglo previo | Igual que el total, salvo arreglos intermedios. |
| `ventaMayor` | $O(1)$ | Guarda solo una referencia al registro máximo actual. |
| `ticketPromedio` | $O(1)$ | Usa variables escalares de apoyo. |
| `ventasPorCiudad` / `ventasPorCiudadM` / `totalCiudadUnaPasada` | $O(1)$ | Acumulan un único total numérico sin colecciones proporcionales a $n$. |
| `ventasDelDia` | $O(n)$ (peor caso) | El arreglo filtrado puede contener hasta todos los registros si todos son del mismo día. |
| `clientesRecurrentes` | $O(u)$ / $O(n)$ | Guarda los clientes recurrentes encontrados; en el peor caso escala con la cantidad de clientes. |
| `totalPorCiudad` | $O(u)$ (peor caso $O(n)$) | Diccionario con una clave por ciudad distinta (en este dominio está acotado a las ciudades presentes). |
| `unidadesPorProducto` | $O(u)$ (peor caso $O(n)$) | Diccionario con una clave por producto distinto. |
| `topProductosPorValor` | $O(u)$ (peor caso $O(n)$) | Construye diccionario por producto, arreglo de entradas (`Object.entries`), copia con `...` y porción `.slice(0, k)`. |

### 4. Decisión final para el motor
Dejaría **`totalCiudadUnaPasada`** como implementación principal del motor.
- **Recursos:** evita 3 arreglos intermedios en cada consulta, reduce el consumo pico de memoria y disminuye la presión sobre el *garbage collector* en servidores con RAM limitada.
- **Legibilidad:** la función es corta, explícita y fácil de auditar; si se desea mantener la claridad declarativa, se puede extraer la normalización a una ayuda pequeña sin pagar el costo de encadenar múltiples pasadas sobre `ventas`.


---

## DIA 3

## Optimización de `clientesRecurrentes` (Método de resolución)

### 1. Entender
- **Entradas:** arreglo `ventas` con objetos que contienen `cliente`.
- **Salidas:** arreglo con los identificadores de clientes que aparecen más de una vez (sin duplicados; el orden puede variar).
- **Restricciones:** responder en menos de 1 segundo con `100.000` ventas; tolerar registros nulos o sin `cliente`.

### 2. Ejemplos y casos borde
- **Arreglo vacío `[]`:** devuelve `[]`.
- **Sin repeticiones `[C01, C02, C03]`:** devuelve `[]`.
- **Un cliente repetido 3 veces `[C01, C01, C01]`:** devuelve `["C01"]` una sola vez.
- **Día 1 (12 ventas):** devuelve `["C01", "C02", "C03"]`.

### 3. Fuerza bruta y complejidad
- La versión original usa dos ciclos `for` anidados más `recurrentes.includes(...)`.
- **Tiempo:** $O(n^2)$ en comparaciones de pares (hasta $O(n^3)$ en peor caso por `includes`).
- **Espacio:** $O(u)$ (peor caso $O(n)$) por el arreglo `recurrentes`.

### 4. Optimizar (idea)
- Eliminar el segundo ciclo y la búsqueda lineal usando estructuras hash en un solo recorrido:
  - **Enfoque `Set`:** `vistos` (`has`/`add`) para detectar la segunda aparición y `recurrentes` (`add`/`size`) para evitar duplicados.
  - **Enfoque `Map`:** `conteo` (`has`/`get`/`set`) para acumular compras por cliente y luego filtrar los que tengan `cantidad > 1`.

### 5. Implementar
- `clientesRecurrentesSet(ventas)` y `comprasPorCliente(ventas)` agregadas en `analitica.js`.

### 6. Probar y medir
- Paridad verificada (comparando listas ordenadas) en **Día 1** y en **5.000 ventas** generadas.

| `n` | Original (`O(n²)`) | `Set` (`O(n)`) | `Map` (`O(n)`) |
| :---: | :---: | :---: | :---: |
| `1.000` | *8.17 ms* | *0.47 ms* | *0.24 ms* |
| `10.000` | *859.65 ms* | *3.52 ms* | *2.56 ms* |
| `100.000` | *omitido (>10k)* | *58.56 ms* | *35.10 ms* |

### Intercambio tiempo vs. memoria
- **Tiempo:** baja de cuadrático a lineal $O(n)$ porque cada consulta/inserción en `Set` y `Map` es en promedio $O(1)$.
- **Memoria:** sube el espacio auxiliar a $O(u)$ (en el peor caso, si todos los clientes son distintos, $O(n)$), ya que se almacenan claves de clientes en `vistos`/`recurrentes` o en las entradas del `Map`. En un servidor con `100.000` ventas, este costo extra de RAM es asumible a cambio de evitar bloqueos de minutos.
omitido (>10k)' │ '58.56 ms' │ '35.10 ms' 


---

## Campaña de fin de año: complementos y frecuencias con `Map`

### 1. Fuerza bruta vs. optimizada (`comboRegalo`)
- **`comboRegaloFuerzaBruta(catalogo, valor)`:** prueba todos los pares `(i, j)` con dos ciclos anidados. Complejidad temporal **$O(n^2)$** y espacial **$O(1)$**.
- **`comboRegalo(catalogo, valor)`:** recorre el catálogo **una sola vez** guardando en un `Map` (`preciosVistos`) los precios ya visitados. Para cada producto consulta si existe su complemento (`valor - precio`) en tiempo promedio $O(1)$.

### 2. Traza de `comboRegalo(catalogo, 87000)`

| Paso | Producto | Precio | Complemento (`87000 - precio`) | ¿Está en `preciosVistos`? | Acción / Estado del `Map` |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | `Origen Nariño 250 g` | `26000` | `61000` | No | Guarda `26000 → Nariño` |
| 2 | `Origen Huila 500 g` | `42000` | `45000` | No | Guarda `42000 → Huila 500 g` |
| 3 | `Origen Sierra 500 g` | `45000` | `42000` | **Sí** | Retorna `[Origen Huila 500 g, Origen Sierra 500 g]` |

### 3. Regla de desempate (`productoEstrellaPorCiudad`)
- Si en una ciudad dos o más productos empatan con la mayor cantidad de apariciones, se conserva **el primero que alcanzó ese máximo** según el orden en que aparece en `conteoProductos` (orden de inserción en el `Map`), usando comparación estricta (`cantidad > maxApariciones`).

### 4. Clasificación de complejidad Big O

| Función | Tiempo | Espacio | Justificación |
| :--- | :---: | :---: | :--- |
| `comboRegalo` | $O(n)$ | $O(n)$ | Un solo recorrido sobre el catálogo; `has`/`get`/`set` en `Map` son $O(1)$ en promedio. |
| `productoEstrellaPorCiudad` | $O(n)$ | $O(n)$ | Un recorrido para contar frecuencias en `Map` anidado por ciudad y otro sobre las claves para hallar el máximo de cada ciudad (total acotado por `n`). |
| `primerClienteUnico` | $O(n)$ | $O(n)$ | Dos recorridos lineales secuenciales (`O(2n) = O(n)`) y un `Map` de frecuencias por cliente. |


---

## Ventana deslizante y dos punteros

### 1. Tres primeras posiciones de la ventana (`k = 7` en septiembre)
- **Posición 1 (días 1–7):** `[320, 410, 280, 390, 510, 620, 700]` → total = `3230`
- **Posición 2 (días 2–8):** `[410, 280, 390, 510, 620, 700, 300]` → total = `3210` (`3230 + 300 - 320`)
- **Posición 3 (días 3–9):** `[280, 390, 510, 620, 700, 300, 290]` → total = `3090` (`3210 + 290 - 410`)

### 2. Resultado en septiembre
- Se identifica la mejor semana con su `diaInicio` y `total` exactos según la salida de `src/verificar_ventanas.js` (ambas versiones coinciden).

### 3. Traza de `parMasCercano` para presupuesto `100.000`
Precios ordenados: `[18000, 26000, 35000, 42000, 45000, 79000, 95000, 120000]`
- `izq = 0 (18000)`, `der = 7 (120000)` → suma `138000 > 100000` → mueve `der--` (hay que bajar el total).
- `izq = 0 (18000)`, `der = 6 (95000)` → suma `113000 > 100000` → mueve `der--`.
- `izq = 0 (18000)`, `der = 5 (79000)` → suma `97000 <= 100000` → guarda mejor (`97000`) y mueve `izq++` (busca acercarse más al presupuesto).
- `izq = 1 (26000)`, `der = 5 (79000)` → suma `105000 > 100000` → mueve `der--`.
- `izq = 1 (26000)`, `der = 4 (45000)` → suma `71000 <= 100000` (menor que `97000`) → mueve `izq++`.
- Continúa hasta `izq >= der`; retorna `[18000, 79000]` (`97000`).

### 4. Complejidad y justificación Big O
- **`mejorSemanaBruta(dias, k)`:** tiempo **$O(n \cdot k)$** (por cada inicio suma `k` elementos), espacio **$O(1)$**.
- **`mejorSemana(dias, k)`:** tiempo **$O(n)$** (calcula la primera ventana y luego hace una suma y una resta por paso, sin recalcular el bloque), espacio **$O(1)$**.
- **`parMasCercano(precios, presupuesto)`:** tiempo **$O(n \log n)$** por el `.sort()` numérico previo (los dos punteros en sí son $O(n)$, pero el ordenamiento domina la cota), espacio **$O(n)$** por la copia `[...normalizados]`.



## Cierre v1.0 — Resumen de los 12 MiniRetos y estrategias de optimización

1. **Diccionario y casos borde:** definición de esquema de ventas y validación de entradas vacías/nulas.
2. **Indicadores base:** `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`.
3. **Ciclos vs. métodos:** paridad entre bucles y `map`/`filter`/`reduce`, conservación del orden.
4. **Agrupaciones y reporte v0.1:** normalización de ciudades, top de productos y formato `es-CO`.
5. **Generador y contador de operaciones:** `generarVentas(n)` y medición empírica de crecimiento.
6. **Diagnóstico $O(n^2)$:** trazas, `console.time` y costo oculto de `includes` en `clientesRecurrentes`.
7. **Complejidad espacial:** `totalCiudadCadena` vs. `totalCiudadUnaPasada` y simplificación $O(4n) \rightarrow O(n)$.
8. **Informe `RENDIMIENTO.md` (v0.2):** tablas, proyecciones a 1.000.000, riesgos y revisión de pares.
9. **Optimización de recurrencia:** reemplazo de búsqueda anidada por `Set` y `Map` en $O(n)$.
10. **Complementos y frecuencias:** búsqueda de pares con `Map` de complementos y conteos por ciudad/cliente.
11. **Ventana deslizante y dos punteros:** `mejorSemana` en $O(n)$ y `parMasCercano` sobre datos ordenados.
12. **Entrega v1.0:** integración en `src/reporte.js` con `process.argv`, comparativa v0.1 vs. v1.0 y clon limpio.

### Estrategias aplicadas en cada optimización
- **Recurrencia (`clientesRecurrentesSet` / `comprasPorCliente`):** hashing en memoria ($O(1)$ promedio) para eliminar pares cruzados y búsquedas lineales.
- **Totales por ciudad (`totalCiudadUnaPasada`):** fusión de etapas en un solo `for...of` para eliminar arreglos intermedios.
- **Complementos (`comboRegalo`):** consulta del complemento `valor - precio` en un `Map` en una pasada.
- **Series temporales (`mejorSemana`):** ventana deslizante (`+entra -sale`) en lugar de re-sumar bloques de tamaño `k`.
- **Presupuestos (`parMasCercano`):** ordenamiento previo + dos punteros convergentes.