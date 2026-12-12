/* Contenido de la Guía: semáforo de alimentos, técnicas, alertas y fuentes. */
window.GUIA = {
  semaforo: [
    { grupo: 'Verduras', icono: '🥬',
      si: ['Lechuga', 'Pepino', 'Repollo', 'Pimentón (rojo, verde, amarillo)', 'Cebolla', 'Zapallo italiano', 'Porotos verdes', 'Coliflor (mejor desmineralizada)', 'Berenjena', 'Ajo y hierbas frescas (en cantidades de condimento)'],
      moderar: ['Papa (SIEMPRE desmineralizada)', 'Zanahoria', 'Zapallo / calabaza', 'Tomate (poca cantidad, mejor sin piel)', 'Brócoli', 'Champiñones', 'Choclo', 'Apio'],
      evitar: ['Espinaca y acelga crudas', 'Palta / aguacate', 'Betarraga / remolacha', 'Camote en grandes cantidades', 'Puré de papas instantáneo', 'Verduras en conserva saladas (aceitunas, pepinillos)', 'Jugo de tomate y salsas de tomate concentradas'] },
    { grupo: 'Frutas', icono: '🍎',
      si: ['Manzana', 'Pera', 'Frutillas', 'Arándanos', 'Frambuesas', 'Piña', 'Uvas', 'Sandía (cuidado con el líquido)', 'Limón', 'Fruta en conserva escurrida'],
      moderar: ['Durazno fresco', 'Mandarina', 'Cerezas', 'Mango', 'Ciruela'],
      evitar: ['CARAMBOLA (fruta estrella): ¡tóxica para el riñón!', 'Plátano', 'Kiwi', 'Melón', 'Naranja y jugo de naranja', 'Damascos', 'Frutas secas (pasas, ciruelas secas, higos, dátiles)', 'Coco y agua de coco'] },
    { grupo: 'Proteínas', icono: '🍗',
      si: ['Clara de huevo (proteína de alta calidad y casi sin fósforo)', 'Pollo y pavo FRESCOS', 'Pescado blanco fresco (merluza, reineta)', 'Carne de vacuno magra fresca', 'Lomo de cerdo fresco'],
      moderar: ['Huevo entero (la yema concentra el fósforo)', 'Salmón', 'Legumbres (lentejas, porotos, garbanzos): según indicación'],
      evitar: ['Embutidos: jamón, salchichas, longaniza, mortadela, salame', 'Carnes "inyectadas", marinadas o con "solución"', 'Nuggets, hamburguesas y apanados comprados', 'Atún, sardinas y jurel en lata (alto en sodio)', 'Mariscos ahumados o en conserva', 'Vísceras (hígado, riñón)'] },
    { grupo: 'Lácteos', icono: '🥛',
      si: ['Bebidas vegetales de arroz o almendra SIN fosfatos añadidos', 'Ricota (porciones pequeñas)', 'Queso crema (poca cantidad)', 'Crema de leche (poca cantidad)', 'Mantequilla sin sal'],
      moderar: ['Leche (½ taza al día aprox.)', 'Yogur natural (½ taza)', 'Quesillo / queso fresco sin sal'],
      evitar: ['Quesos maduros: parmesano, mantecoso, gauda, laminados', 'Quesos fundidos y para untar con sales fundentes', 'Leche condensada y en polvo', 'Helados de leche en exceso', 'Postres lácteos industriales'] },
    { grupo: 'Cereales y panes', icono: '🍞',
      si: ['Pan sin sal', 'Arroz blanco', 'Fideos / pasta blanca', 'Pastas y harinas hipoproteicas (en farmacias)', 'Cuscús', 'Polenta', 'Maicena', 'Galletas caseras sin sal'],
      moderar: ['Avena (¼–⅓ taza)', 'Pan integral', 'Arroz integral', 'Cabritas caseras sin sal'],
      evitar: ['Pan común (marraqueta, hallulla: mucha sal)', 'Galletas saladas y snacks', 'Cereales de desayuno con chocolate o salvado', 'Queques y bizcochos con polvo de hornear', 'Masas compradas (tapas de empanada, tortillas)'] },
    { grupo: 'Bebidas', icono: '🥤',
      si: ['Agua', 'Agua con limón, pepino o menta', 'Limonada casera', 'Té y café en cantidades moderadas', 'Infusiones comunes (manzanilla, menta, cedrón)'],
      moderar: ['Jugos naturales de manzana, pera o piña', 'Café (1–2 tazas: tiene potasio)'],
      evitar: ['Bebidas cola y gaseosas oscuras (ácido fosfórico)', 'Bebidas isotónicas y energéticas', 'Jugo de naranja, tomate o néctar de plátano', 'Chocolate caliente y leche con cacao', 'Infusiones "depurativas" o hierbas medicinales sin consultar', 'Alcohol'] },
    { grupo: 'Condimentos', icono: '🧂',
      si: ['Ajo, cebolla, ciboulette', 'Hierbas frescas y secas: orégano, albahaca, romero, tomillo, laurel, perejil, cilantro, eneldo', 'Especias: pimienta, comino, pimentón dulce, cúrcuma, canela, nuez moscada, jengibre', 'Limón, vinagre, ralladura de cítricos', 'Aceite de oliva'],
      moderar: ['Mayonesa casera sin sal', 'Azúcar y miel (si hay diabetes, según indicación)'],
      evitar: ['SAL LIGHT, sal dietética o sustitutos de sal con potasio (cloruro de potasio)', 'Cubos de caldo y sopas en sobre', 'Salsa de soya (incluso la "reducida en sodio")', 'Kétchup, mostaza y salsas comerciales', 'Aliños completos con sal', 'Glutamato monosódico', 'Polvo de hornear común (lleva fosfatos de sodio)'] }
  ],
  tecnicas: [
    { titulo: 'Desmineralizar papas y verduras (bajar el potasio)', icono: '💧', pasos: [
      'Pela y corta en trozos pequeños, láminas finas o ralla (mientras más superficie, más potasio sale).',
      'Remoja en agua abundante (10 veces el volumen) por varias horas o toda la noche, cambiando el agua 2–3 veces.',
      'Hierve en agua nueva 5 minutos y BOTA esa agua.',
      'Cocina de nuevo en agua nueva hasta que esté tierna (doble cocción).',
      'Nunca uses el agua de cocción para sopas, salsas ni guisos.'
    ], nota: 'Estudios del USDA (Bethke y Jansky, 2008) muestran que hervir papa en cubos reduce el potasio alrededor de 50% y rallada hasta 75%. El remojo solo, sin hervir, casi no lo reduce. La verdura congelada o en conserva (escurrida) tiene menos potasio. Hervir también reduce vitaminas C y del complejo B.' },
    { titulo: 'Dar sabor sin sal', icono: '🌿', pasos: [
      'Sofríe bien la cebolla y el ajo a fuego bajo hasta que se doren: es la base de sabor de casi todo.',
      'Tuesta las especias secas 30 segundos en el aceite caliente: su aroma se multiplica.',
      'Agrega ácido al final: limón, ralladura de limón o un chorrito de vinagre "despiertan" el sabor y engañan al paladar.',
      'Asa las verduras a alta temperatura para caramelizarlas (pimentón, cebolla, zapallo italiano).',
      'Usa hierbas frescas al final (albahaca, perejil, cilantro, ciboulette) y las secas durante la cocción (orégano, tomillo, laurel, romero).',
      'Prepara tus propias mezclas de condimentos (ver abajo) y tenlas en frascos.'
    ] },
    { titulo: 'Mezclas de condimentos sin sal', icono: '🫙', mezclas: [
      { n: 'Para carnes y pollo', i: '2 cdas pimentón dulce, 1 cda ajo en polvo, 1 cda cebolla en polvo, 1 cda orégano, 1 cdta comino, ½ cdta pimienta.' },
      { n: 'Para pescados', i: '2 cdas eneldo seco, 1 cda perejil seco, 1 cda ralladura de limón deshidratada, 1 cdta ajo en polvo, ½ cdta pimienta blanca.' },
      { n: 'Para verduras y arroz', i: '1 cda tomillo, 1 cda albahaca seca, 1 cda orégano, 1 cdta cúrcuma, 1 cdta ajo en polvo.' },
      { n: 'Dulce (postres y desayunos)', i: '3 cdas canela, 1 cdta nuez moscada, 1 cdta jengibre en polvo, ½ cdta clavo de olor molido.' }
    ] },
    { titulo: 'Menos fósforo: aprende a leer etiquetas', icono: '🔍', pasos: [
      'El fósforo de los aditivos se absorbe mucho más (sobre 70–80%) que el de los alimentos naturales (40–60%) o el de las plantas (menos de 40–50%).',
      'Busca en los ingredientes cualquier palabra con "FOSF": fosfato, polifosfato, pirofosfato, ácido fosfórico.',
      'Códigos de aditivos con fósforo: E338, E339, E340, E341, E343, E450, E451, E452.',
      'Se esconden en: embutidos, carnes marinadas, quesos fundidos, bebidas cola, polvo de hornear, productos de panadería industrial, comidas congeladas listas.',
      'Prefiere siempre alimentos frescos y cocina en casa.'
    ] },
    { titulo: 'Menos sodio: claves de compra', icono: '🛒', pasos: [
      'La meta general en ERC es menos de 2.300 mg de sodio al día (≈ 1 cucharadita de sal en TOTAL, incluida la que ya traen los alimentos).',
      '"Bajo en sodio" = 140 mg o menos por porción. Más de 400 mg por porción es alto.',
      'Pide el pan sin sal en tu panadería o hazlo en casa (ver receta).',
      'Enjuagar las conservas reduce algo el sodio, pero no lo elimina.',
      'Saca el salero de la mesa.'
    ] },
    { titulo: 'Proteína: ni mucha ni poca', icono: '⚖️', pasos: [
      'En etapas 3–5 sin diálisis se recomienda una dieta baja en proteína (0,55–0,6 g por kilo de peso; 0,6–0,8 si hay diabetes) porque reduce el trabajo del riñón.',
      'Esto requiere comer suficientes calorías (aceites, arroz, pasta, pan sin sal, azúcares si no hay diabetes) para no perder músculo.',
      'Las pastas, harinas y panes "hipoproteicos" o "aproteicos" (en farmacias y tiendas especializadas) permiten comer más volumen con menos proteína.',
      'En diálisis la necesidad SUBE (1,0–1,2 g/kg): la app aumenta automáticamente la carne, pollo, pescado o claras de cada receta.',
      'La pérdida de peso sin buscarla, el cansancio o la falta de apetito deben conversarse con el equipo médico.'
    ] }
  ],
  alertas: [
    { t: 'Carambola (fruta estrella)', d: 'Contiene una neurotoxina (caramboxina) que el riñón enfermo no puede eliminar: puede causar hipo persistente, confusión, convulsiones e incluso la muerte. Debe evitarse por completo, también en jugos.' },
    { t: 'Sal light, sal dietética y sustitutos de sal', d: 'Reemplazan el sodio por cloruro de potasio. En enfermedad renal avanzada pueden subir el potasio en sangre a niveles peligrosos para el corazón. La National Kidney Foundation advierte contra su uso sin indicación médica.' },
    { t: 'Hierbas medicinales y suplementos', d: 'Productos "naturales", infusiones depurativas, suplementos de vitaminas (especialmente vitamina A y dosis altas de vitamina C) y antiinflamatorios (ibuprofeno, naproxeno, diclofenaco) pueden dañar el riñón. Consulta antes de tomar cualquier cosa.' },
    { t: 'Polvo de hornear y productos de pastelería', d: 'El polvo de hornear común contiene fosfatos de sodio. En nuestras recetas usamos claras batidas o huevos batidos para dar volumen.' },
    { t: 'Líquidos en diálisis', d: 'Si tienes restricción de líquidos, cuentan: agua, té, café, jugos, sopas, cremas, gelatina, helados y hielo. Chupar hielo picado o un gajo de limón frío ayuda con la sed.' }
  ],
  fuentes: [
    { n: 'KDOQI Clinical Practice Guideline for Nutrition in CKD: 2020 Update (NKF / Academy of Nutrition and Dietetics)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8045140' },
    { n: 'National Kidney Foundation — Por qué evitar la carambola', u: 'https://www.kidney.org/kidney-topics/why-you-should-avoid-eating-starfruit' },
    { n: 'NKF — Cómo preparar un plato adecuado para los riñones', u: 'https://www.kidney.org/es/temas-del-rinon/preparar-plato-adecuado-renos' },
    { n: 'NIDDK — Dieta y nutrición para adultos con ERC avanzada', u: 'https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-rinones/informacion-general/alimentos-nutricion/dieta-nutricion-adultos-enfermedad-renal-cronica-avanzada' },
    { n: 'Bethke PC, Jansky SH. Efecto de hervir y lixiviar sobre el potasio de la papa. J Food Sci 2008', u: 'https://pubmed.ncbi.nlm.nih.gov/18576999/' },
    { n: 'Kalantar-Zadeh K. y col. Fuentes de fósforo dietario en ERC (orgánico vs. aditivos)', u: 'https://pubmed.ncbi.nlm.nih.gov/20093346/' },
    { n: 'Guía de alimentación en la insuficiencia renal crónica — Osakidetza (Gobierno Vasco)', u: 'https://www.euskadi.eus/gobierno-vasco/contenidos/informacion/hd_publicaciones/es_hdon/adjuntos/Guia_Alimentacion_Insuficiencia_Renal_C.pdf' },
    { n: 'Posición de NKF, AAKP y Academia de Nutrición sobre sustitutos de sal con potasio (2023)', u: 'https://aakp.org/wp-content/uploads/2023/08/Opposition-of-Potassium-Salt-Subtitutes_FINAL08.08.23PM.pdf' },
    { n: 'USDA FoodData Central (composición de alimentos)', u: 'https://fdc.nal.usda.gov/' }
  ]
};

/*
 * Semáforo personalizado. Parte de la lista general (pensada para etapas 3–5) y la ajusta
 * según el perfil, en este orden: etapa, diálisis, potasio alto y diabetes (la regla más
 * estricta queda al final). Criterios:
 *  - Etapas 1–2 (KDOQI 2020 / NKF): potasio y fósforo normalmente no se restringen si los
 *    exámenes son normales; por eso suben de columna, salvo que el potasio esté alto.
 *  - Diálisis: la proteína sube a 1,0–1,2 g/kg; el huevo entero y el salmón pasan a preferir.
 *  - Potasio alto: alimentos de la lista "alta en potasio" de la NKF bajan a evitar.
 *  - Diabetes (ADA / KDIGO 2022): azúcares, jugos y harinas dulces se limitan.
 * Cada regla: [condición, grupo, inicio del texto, columna destino (o null), motivo, nota, texto nuevo].
 */
(function () {
  var G = window.GUIA;
  function e12(p) { return p.etapa === 'e12' && !p.potasioAlto; }
  function e12P(p) { return p.etapa === 'e12'; }
  function dial(p) { return p.etapa === 'hd' || p.etapa === 'dp'; }
  function kAlto(p) { return !!p.potasioAlto; }
  function diab(p) { return !!p.diabetes; }
  var K12 = 'Etapas 1–2', NK12 = 'El potasio no suele restringirse en esta etapa si tus exámenes son normales.';
  var NP12 = 'El fósforo no suele restringirse en esta etapa si tus exámenes son normales.';

  G.ajustes = [
    // Etapas 1–2 con potasio normal
    [e12, 'Verduras', 'Papa', 'si', K12, NK12, 'Papa (desmineralizar es opcional)'],
    [e12, 'Verduras', 'Zanahoria', 'si', K12, NK12],
    [e12, 'Verduras', 'Zapallo / calabaza', 'si', K12, NK12],
    [e12, 'Verduras', 'Tomate', 'si', K12, NK12, 'Tomate'],
    [e12, 'Verduras', 'Brócoli', 'si', K12, NK12],
    [e12, 'Verduras', 'Champiñones', 'si', K12, NK12],
    [e12, 'Verduras', 'Choclo', 'si', K12, NK12],
    [e12, 'Verduras', 'Apio', 'si', K12, NK12],
    [e12, 'Verduras', 'Espinaca y acelga', 'moderar', K12, NK12],
    [e12, 'Verduras', 'Palta', 'moderar', K12, NK12],
    [e12, 'Verduras', 'Betarraga', 'moderar', K12, NK12],
    [e12, 'Verduras', 'Camote', 'moderar', K12, NK12],
    [e12, 'Frutas', 'Durazno', 'si', K12, NK12],
    [e12, 'Frutas', 'Mandarina', 'si', K12, NK12],
    [e12, 'Frutas', 'Cerezas', 'si', K12, NK12],
    [e12, 'Frutas', 'Mango', 'si', K12, NK12],
    [e12, 'Frutas', 'Ciruela', 'si', K12, NK12],
    [e12, 'Frutas', 'Plátano', 'moderar', K12, NK12],
    [e12, 'Frutas', 'Kiwi', 'moderar', K12, NK12],
    [e12, 'Frutas', 'Melón', 'moderar', K12, NK12],
    [e12, 'Frutas', 'Naranja', 'moderar', K12, NK12],
    [e12, 'Frutas', 'Damascos', 'moderar', K12, NK12],
    [e12, 'Frutas', 'Coco', 'moderar', K12, NK12],
    [e12, 'Proteínas', 'Legumbres', 'si', K12, 'Buena proteína vegetal; potasio y fósforo no suelen restringirse en esta etapa.', 'Legumbres (lentejas, porotos, garbanzos)'],
    [e12, 'Lácteos', 'Leche', 'si', K12, NP12, 'Leche'],
    [e12, 'Lácteos', 'Yogur', 'si', K12, NP12, 'Yogur natural'],
    // Etapas 1–2 (fósforo), aunque el potasio esté alto
    [e12P, 'Proteínas', 'Huevo entero', 'si', K12, NP12, 'Huevo entero'],
    [e12P, 'Lácteos', 'Quesillo', 'si', K12, NP12],
    [e12P, 'Cereales y panes', 'Avena', 'si', K12, NP12 + ' Aporta fibra.', 'Avena'],
    [e12P, 'Cereales y panes', 'Pan integral', 'si', K12, NP12 + ' Aporta fibra.'],
    [e12P, 'Cereales y panes', 'Arroz integral', 'si', K12, NP12 + ' Aporta fibra.'],
    // Diálisis: más proteína
    [dial, 'Proteínas', 'Huevo entero', 'si', 'Diálisis', 'En diálisis necesitas más proteína; tu quelante ayuda con el fósforo.', 'Huevo entero'],
    [dial, 'Proteínas', 'Salmón', 'si', 'Diálisis', 'En diálisis necesitas más proteína.'],
    [dial, 'Bebidas', '+Sopas, jaleas, helados y hielo', 'moderar', 'Diálisis', 'También cuentan como líquido: anótalos en el registro.'],
    // Potasio alto
    [kAlto, 'Verduras', 'Zapallo / calabaza', 'evitar', 'Potasio alto', 'Muy alto en potasio.'],
    [kAlto, 'Verduras', 'Tomate', 'evitar', 'Potasio alto', 'Alto en potasio, incluso fresco.', 'Tomate fresco'],
    [kAlto, 'Verduras', 'Papa', 'moderar', 'Potasio alto', 'Solo desmineralizada (remojo y doble cocción) y en porción pequeña.'],
    [kAlto, 'Frutas', 'Mango', 'evitar', 'Potasio alto', 'Alto en potasio.'],
    [kAlto, 'Proteínas', 'Legumbres', 'evitar', 'Potasio alto', 'Muy altas en potasio: solo si tu equipo lo indica.', 'Legumbres (lentejas, porotos, garbanzos)'],
    [kAlto, 'Bebidas', 'Té y café', 'si', 'Potasio alto', 'El café tiene potasio: máximo 1 taza al día.', 'Té en cantidades moderadas'],
    [kAlto, 'Bebidas', 'Café (1–2 tazas', 'moderar', 'Potasio alto', null, 'Café (máximo 1 taza: tiene potasio)'],
    // Diabetes
    [diab, 'Condimentos', 'Azúcar y miel', 'evitar', 'Diabetes', 'Solo en cantidad mínima y si tu equipo lo permite.', 'Azúcar, miel y mermeladas con azúcar'],
    [diab, 'Condimentos', '+Endulzantes sin calorías (sucralosa, stevia), en poca cantidad', 'si', 'Diabetes', null],
    [diab, 'Frutas', 'Fruta en conserva', 'moderar', 'Diabetes', 'Elige la conservada en jugo o agua, nunca en almíbar.', 'Fruta en conserva en jugo o agua, escurrida'],
    [diab, 'Bebidas', 'Jugos naturales', 'evitar', 'Diabetes', 'Suben rápido el azúcar: mejor la fruta entera.', 'Jugos de fruta (incluso naturales)'],
    [diab, 'Bebidas', 'Limonada casera', 'si', 'Diabetes', null, 'Limonada casera sin azúcar o con endulzante'],
    [diab, 'Cereales y panes', 'Pan sin sal', 'si', 'Diabetes', 'En porción medida: sube el azúcar.'],
    [diab, 'Cereales y panes', 'Arroz blanco', 'si', 'Diabetes', 'En porción medida: sube el azúcar.'],
    [diab, 'Cereales y panes', 'Fideos', 'si', 'Diabetes', 'En porción medida: sube el azúcar.'],
    [diab, 'Cereales y panes', 'Maicena', 'moderar', 'Diabetes', 'Sube rápido el azúcar.'],
    [diab, 'Cereales y panes', 'Galletas caseras', 'moderar', 'Diabetes', 'Suelen llevar azúcar.']
  ];

  var COLS = ['si', 'moderar', 'evitar'];
  // Devuelve los grupos con ítems {t, motivos[], notas[], movido} ajustados al perfil.
  G.semaforoPara = function (perfil) {
    var grupos = G.semaforo.map(function (g) {
      var o = { grupo: g.grupo };
      COLS.forEach(function (c) { o[c] = g[c].map(function (t) { return { t: t, motivos: [], notas: [], movido: false }; }); });
      return o;
    });
    var usados = {};
    G.ajustes.forEach(function (r) {
      if (!r[0](perfil)) return;
      var g = grupos.filter(function (x) { return x.grupo === r[1]; })[0];
      if (!g) return;
      var item = null, desde = null, pos = -1;
      if (r[2].charAt(0) === '+') {
        item = { t: r[2].slice(1), motivos: [], notas: [], movido: true };
      } else {
        COLS.forEach(function (c) { g[c].forEach(function (it, i) { if (!item && it.t.indexOf(r[2]) === 0) { item = it; desde = c; pos = i; g[c].splice(i, 1); } }); });
        if (!item) return;
        if (r[3] && r[3] !== desde) item.movido = true;
      }
      if (r[6]) item.t = r[6];
      if (item.motivos.indexOf(r[4]) < 0) item.motivos.push(r[4]);
      if (r[5]) item.notas.push(r[5]);
      var dest = r[3] || desde;
      if (dest === desde && pos >= 0) g[dest].splice(pos, 0, item); else g[dest].push(item);
      usados[r[4]] = true;
    });
    return { grupos: grupos, motivos: Object.keys(usados) };
  };
})();
