const catalogo = require('./catalogo');
const { mejorSemanaBruta, mejorSemana, parMasCercano } = require('./analitica');

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
]

const brutaSept = mejorSemanaBruta(ventasDiarias, 7)
const deslSept = mejorSemana(ventasDiarias, 7)
console.log("Septiembre bruta:", brutaSept)
console.log("Septiembre ventana:", deslSept)
console.log("Coinciden septiembre:", JSON.stringify(brutaSept) === JSON.stringify(deslSept) ? "OK" : "DIFERENTE")
console.log("k > días:", mejorSemana([100, 200], 7))

const dias100k = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 6000) + 200)

console.time("mejorSemanaBruta 100k")
const rBruta100k = mejorSemanaBruta(dias100k, 7)
console.timeEnd("mejorSemanaBruta 100k")

console.time("mejorSemana 100k")
const rDesl100k = mejorSemana(dias100k, 7)
console.timeEnd("mejorSemana 100k")

console.log("coinciden 100k:", JSON.stringify(rBruta100k) === JSON.stringify(rDesl100k) ? "OK" : "DIFERENTE")

console.log("Presupuesto 100.000:", parMasCercano(catalogo, 100000))
console.log("Presupuesto 140.000:", parMasCercano(catalogo, 140000))
console.log("Presupuesto 40.000 :", parMasCercano(catalogo, 40000))