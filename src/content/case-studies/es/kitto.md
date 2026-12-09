---
project: kitto
title: Repartir las facturas de casa sin una hoja de cálculo
draft: false
format: short
blocks:
  - label: "El problema"
    title: "Una casa no es un único presupuesto"
    body: "El gasto son categorías, supermercados y meses, y el banco te da un XLS que nadie quiere abrir. Repartir los costes por ingresos lo pone peor."
  - label: "La construcción"
    title: "Un parser por banco"
    body: "Una app React con Zustand y Recharts que importa exportaciones XLS y XLSX, con un parser por formato, y enseña el historial por categoría, comercio y mes."
  - label: "Lo que demuestra"
    title: "El parser es el producto"
    body: "Cada banco se inventa sus columnas. Leerlas sin pedir una plantilla CSV fue la mayor parte del trabajo."
  - label: "Conectado"
    title: "Kura lo lee, nunca escribe"
    body: "[Kura](/es/projects/kura), mi app de finanzas, lee de Kitto el reparto de cada mes con un contrato versionado de solo lectura."
---

Reparto proporcional de costes, calculado con los números reales.
