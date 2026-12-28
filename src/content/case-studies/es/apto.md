---
project: apto
title: El teórico del permiso B, racha a racha
draft: false
format: short
blocks:
  - label: "El problema"
    title: "Preguntas oficiales dispersas y normas que cambian"
    body: "La DGT no publica su banco de preguntas, la normativa cambia (RD 518/2026 y baliza V-16 en 2026) y un plan de estudio privado debe apoyarse en fuentes verificables, no en la memoria."
  - label: "La app"
    title: "2.999 preguntas y un bucle diario"
    body: "Apto reúne 2.999 preguntas y 470 fichas de regla en los 17 temas, simulacros de 30 preguntas, los 54 tests de la revista DGT, misión diaria, racha, recordatorios y cuenta atrás para el examen. Todo funciona en modo avión."
  - label: "La decisión"
    title: "Corrección determinista, IA opcional"
    body: "La respuesta correcta es un dato fijo, y la corrección, el plan de estudio y el indicador de «listo» son reglas en Kotlin puro. El tutor es opcional, corre en el dispositivo con llama.cpp y BM25, cita fichas de regla con [1] y nunca escribe ni corrige preguntas."
  - label: "Lo que demuestra"
    title: "El contenido con fuente es producto"
    body: "Un pipeline en YAML valida fichas de regla, referencias y fechas de revisión y exporta un JSON con hash. Las migraciones de Room guardan el progreso y la app no tiene permiso de INTERNET. El motor llama.cpp se comparte con [Haven](/es/projects/haven)."
---
