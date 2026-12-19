
# Café Origen - Analítica de ventas

## Descripción

Proyecto desarrollado en JavaScript y Node.js para analizar las ventas de una cafetería.

Permite calcular métricas de ventas, consultar resultados por ciudad y producto, identificar clientes recurrentes y comparar distintas técnicas de optimización y complejidad algorítmica.

**Repositorio:** https://github.com/alejo761-collab/cafe-origen-analitica

## Requisitos

- Tener Node.js instalado.
- Tener el proyecto descargado.

No se requiere instalar dependencias externas.

## Instalación

Clona el repositorio:

```bash
git clone [https://github.com/alejo761-collab/cafe-origen-analitica.git](https://github.com/alejo761-collab/cafe-origen-analitica.git)
```

Entra a la carpeta del proyecto:

```bash
cd cafe-origen-analitica
```

## Estructura del proyecto

```text
cafe-origen-analitica/
├── src/
│   ├── analitica.js               # Funciones principales de análisis de ventas
│   ├── catalogo.js                # Catálogo de productos
│   ├── datos.js                   # Datos de ejemplo
│   ├── explorar.js                # Script para explorar los datos
│   ├── generador.js               # Generador de datos para pruebas de volumen
│   ├── medir.js                   # Mediciones de rendimiento general
│   ├── medir-recurrentes.js       # Mediciones de clientes recurrentes
│   ├── reporte.js                 # Genera el reporte principal en consola
│   ├── verificador-recurrentes.js # Verificación de lógica de clientes recurrentes
│   ├── verificar.js               # Verificaciones generales
│   ├── verificar-campana.js       # Verificación de combinaciones/campaña
│   ├── verificar-pasadas.js       # Verificación de soluciones en una o varias pasadas
│   └── verificar-ventanas.js      # Verificación de ventana deslizante
├── RENDIMIENTO.md                 # Análisis de complejidad y benchmarks
├── bitacora.md                    # Registro del proceso de desarrollo
└── README.md                      # Documentación principal del proyecto
```

## Funcionalidades

- Calcular el total de ventas y las unidades vendidas.
- Encontrar la venta de mayor valor.
- Consultar ventas por ciudad y por producto.
- Generar un ranking de productos.
- Identificar clientes recurrentes.
- Probar búsquedas y combinaciones de productos.
- Comparar distintas formas de resolver un mismo problema y medir su rendimiento.

## Cómo ejecutar

Desde la carpeta raíz del proyecto:

**Ejecutar el reporte principal:**

```bash
node src/reporte.js
```

**Generar un reporte con 100.000 ventas:**

```bash
node src/reporte.js 100000
```

**Ejecutar las verificaciones:**

```bash
node src/verificar.js
node src/verificar-pasadas.js
node src/verificar-ventanas.js
node src/verificar-campana.js
node src/verificador-recurrentes.js
```

**Ejecutar las mediciones de rendimiento:**

```bash
node src/medir.js
node src/medir-recurrentes.js
```

**Explorar los datos:**

```bash
node src/explorar.js
```

## Optimización

Durante el proyecto se trabajó con ciclos, métodos de arreglos, `Set`, `Map`, ventana deslizante y dos punteros.

El análisis de complejidad y los resultados de las mediciones se encuentran en `RENDIMIENTO.md`.

## Bitácora

El proceso de desarrollo, las pruebas y las decisiones técnicas están documentados en `bitacora.md`.

## Tecnologías

- JavaScript
- Node.js
- Git y GitHub

---
gen-analitica
```

## Estructura

- `src/analitica.js`: funciones de análisis de ventas.
- `src/catalogo.js`: catálogo de productos.
- `src/datos.js`: datos de ejemplo.
- `src/reporte.js`: genera el reporte principal.
- `src/generador.js`: genera datos para las pruebas.
- `src/verificar.js` y otros archivos `verificar`: realizan comprobaciones.
- `src/medir.js` y `src/medir-recurrentes.js`: realizan mediciones.
- `README.md`: información del proyecto.
- `RENDIMIENTO.md`: análisis de complejidad.
- `bitacora.md`: registro del desarrollo.

## Funcionalidades

- Calcular el total de ventas y las unidades vendidas.
- Encontrar la venta de mayor valor.
- Consultar ventas por ciudad y producto.
- Crear un ranking de productos.
- Identificar clientes recurrentes.
- Probar búsquedas y combinaciones de productos.
- Comparar distintas formas de resolver un problema.

## Cómo ejecutar

Desde la carpeta principal del proyecto:

Ejecutar el reporte:

```bash
node src/reporte.js
```

Generar un reporte con 100.000 ventas:

```bash
node src/reporte.js 100000
```

Ejecutar las verificaciones:

```bash
node src/verificar.js
node src/verificar-pasadas.js
node src/verificar-ventanas.js
node src/verificar-campana.js
node src/verificador-recurrentes.js
```

Ejecutar las mediciones:

```bash
node src/medir.js
node src/medir-recurrentes.js
```

Explorar los datos:

```bash
node src/explorar.js
```

## Optimización

Durante el proyecto se trabajó con ciclos, métodos de arreglos, `Set`, `Map`, ventana deslizante y dos punteros.

El análisis de complejidad y las mediciones se encuentran en `RENDIMIENTO.md`.

## Bitácora

El proceso de desarrollo, las pruebas y las decisiones tomadas se encuentran en `bitacora.md`.

## Tecnologías

- JavaScript
- Node.js
- Git y GitHub

---

**Proyecto académico - Café Origen**