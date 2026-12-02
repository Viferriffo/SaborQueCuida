# Sabor que Cuida

![Logo](img/logo.webp)

Recetario y planificador de comidas para personas con enfermedad renal crónica (ERC).

## Cómo abrirla
Haz **doble clic en `index.html`**: se abre en el navegador (Chrome o Edge recomendados). No necesita internet ni instalación.
Los datos (perfil, favoritas, menú, lista de compras, registro de líquidos) se guardan en ese navegador de ese computador.

## Qué incluye
- 102 recetas (desayunos, almuerzos, meriendas/once, cenas y bebidas), todas sin sal agregada.
- Semáforo por etapa (1–2, 3, 4, 5 sin diálisis, hemodiálisis, diálisis peritoneal): las porciones de proteína se ajustan solas.
- Nutrientes por porción: energía, proteína, sodio, potasio, fósforo, calcio, hierro, vitaminas A y C, fibra.
- Modo cocina: pantalla completa con letra grande, un paso a la vez, lista de ingredientes para marcar y temporizadores con alarma que se detectan solos en cada paso.
- "Tengo en casa": marca lo que tienes y te dice qué puedes cocinar.
- Menú semanal con sugerencia automática, totales diarios y lista de compras.
- Registro diario de líquidos: botones rápidos (vaso, taza, sopa, hielo…), anillo con lo que queda del límite, historial de 7 días. El límite se configura en Perfil (en hemodiálisis se estima 500 ml + lo que orinas). Las sopas y bebidas tienen un botón para registrarlas.
- Guía: semáforo de alimentos, técnicas (doble cocción), alertas (carambola, sal light) y fuentes.

## Archivos
- `js/ingredientes.js` — tabla de nutrientes por 100 g (USDA/BEDCA).
- `js/recetas-1.js` a `recetas-5.js` — recetas. Para agregar una, copia el formato de una existente.
- `js/nutricion.js` — metas por etapa (KDOQI 2020) y cálculo del semáforo.

> Esta app no reemplaza las indicaciones del nefrólogo/a ni de la nutricionista. Los valores nutricionales son estimaciones.
