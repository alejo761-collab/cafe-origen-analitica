# Cafe Origen Analitica (v1.0)

Motor de analítica de ventas en Node.js para consultar indicadores, agrupaciones, campañas, ventanas de tiempo y rendimiento desde consola. Evoluciona el reporte base de v0.1 integrando búsquedas en tiempo lineal (`Set` / `Map`), ventana deslizante y dos punteros.

> **Repositorio:** https://github.com/alejo761-collab/cafe-origen-analitica.git

## Cómo ejecutarlo

Ejecuta los comandos desde la raíz del repositorio:

```bash
# Reporte principal con los 12 datos reales del Día 1
node reporte.js

# Reporte principal con n ventas generadas
node reporte.js 100000

# Scripts de verificación y medición 
node verificar.js
node verificar-pasadas.js
node verificar-ventanas.js
node explorar.js