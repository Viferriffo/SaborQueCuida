/*
 * Motor nutricional: etapas, metas diarias y cálculo de nutrientes por receta.
 * Basado en KDOQI/Academia de Nutrición y Dietética 2020 (Guía de nutrición en ERC) y
 * recomendaciones de la National Kidney Foundation. Los valores de potasio y fósforo son
 * REFERENCIAS HABITUALES: la guía indica individualizarlos según los exámenes de sangre.
 */
(function () {
  var ETAPAS = {
    e12: {
      id: 'e12', corto: 'Etapas 1–2', nombre: 'ERC etapas 1–2 (función renal normal o levemente disminuida)',
      protKg: 0.8, protKgDiab: 0.8, factorProt: 1.5, k: 3500, p: 1000, na: 2300, liquidos: null, dialisis: false,
      resumen: 'Proteína normal-moderada (~0,8 g/kg). Lo más importante es reducir la sal (menos de 2.300 mg de sodio al día), cuidar la presión y el azúcar. El potasio y el fósforo normalmente no se restringen, salvo que los exámenes lo indiquen.',
      lix: 'La desmineralización de verduras es opcional: úsala solo si tu potasio en sangre está alto.'
    },
    e3: {
      id: 'e3', corto: 'Etapa 3', nombre: 'ERC etapa 3 (3a y 3b, disminución moderada)',
      protKg: 0.6, protKgDiab: 0.7, factorProt: 1, k: 3000, p: 1000, na: 2300, liquidos: null, dialisis: false,
      resumen: 'Dieta baja en proteína (0,55–0,6 g/kg; 0,6–0,8 si hay diabetes) para proteger el riñón. Sodio bajo 2.300 mg. Empieza a ser importante evitar los aditivos con fósforo. Potasio según exámenes.',
      lix: 'Desmineraliza papas y verduras de potasio medio-alto si tus exámenes muestran potasio elevado.'
    },
    e4: {
      id: 'e4', corto: 'Etapa 4', nombre: 'ERC etapa 4 (disminución severa, prediálisis)',
      protKg: 0.6, protKgDiab: 0.7, factorProt: 1, k: 2500, p: 900, na: 2300, liquidos: null, dialisis: false,
      resumen: 'Dieta baja en proteína (0,55–0,6 g/kg; 0,6–0,8 si hay diabetes) con suficientes calorías (25–35 kcal/kg) para no perder peso ni músculo. Sodio bajo 2.300 mg. El fósforo y el potasio suelen necesitar control: sigue los valores que indique tu equipo médico.',
      lix: 'Se recomienda desmineralizar (remojo + doble cocción) papas y verduras de potasio medio-alto.'
    },
    e5: {
      id: 'e5', corto: 'Etapa 5 sin diálisis', nombre: 'ERC etapa 5 sin diálisis (manejo conservador)',
      protKg: 0.6, protKgDiab: 0.7, factorProt: 1, k: 2000, p: 800, na: 2300, liquidos: null, dialisis: false,
      resumen: 'Dieta baja en proteína (0,55–0,6 g/kg, o menos con suplementos de cetoanálogos si el médico lo indica). Control estricto de sodio, potasio y fósforo. A veces también de líquidos.',
      lix: 'Desmineraliza siempre papas y verduras de potasio medio-alto.'
    },
    hd: {
      id: 'hd', corto: 'Hemodiálisis', nombre: 'Hemodiálisis',
      protKg: 1.1, protKgDiab: 1.1, factorProt: 2.5, k: 2000, p: 900, na: 2300, liquidos: 'Habitualmente 500 ml + lo que orinas en 24 h (el equipo de diálisis te indica tu cifra).', dialisis: true,
      resumen: 'La proteína SUBE (1,0–1,2 g/kg) porque la diálisis elimina proteína: las porciones de carne, pollo, pescado y huevo se aumentan. Control estricto de sodio, potasio, fósforo y líquidos.',
      lix: 'Desmineraliza siempre papas y verduras de potasio medio-alto.'
    },
    dp: {
      id: 'dp', corto: 'Diálisis peritoneal', nombre: 'Diálisis peritoneal',
      protKg: 1.1, protKgDiab: 1.1, factorProt: 2.5, k: 3000, p: 900, na: 2300, liquidos: 'Según indicación del equipo (suele ser algo más flexible que en hemodiálisis).', dialisis: true,
      resumen: 'Proteína alta (1,0–1,2 g/kg) por las pérdidas en el líquido de diálisis. El potasio suele ser menos restrictivo que en hemodiálisis (incluso a veces bajo). Control de sodio, fósforo y líquidos.',
      lix: 'Desmineraliza según tus exámenes de potasio.'
    }
  };

  // parte = fracción de la meta diaria que se asigna a cada comida (partePr = solo para proteína,
  // que se concentra en almuerzo y cena, como en los menús hipoproteicos habituales)
  var COMIDAS = {
    desayuno: { nombre: 'Desayuno', icono: '☀️', parte: 0.22, partePr: 0.20 },
    almuerzo: { nombre: 'Almuerzo', icono: '🍽️', parte: 0.30, partePr: 0.35 },
    merienda: { nombre: 'Merienda / Once', icono: '🫖', parte: 0.13, partePr: 0.08 },
    cena: { nombre: 'Cena', icono: '🌙', parte: 0.28, partePr: 0.32 },
    bebida: { nombre: 'Bebidas', icono: '🥤', parte: 0.07, partePr: 0.05 }
  };

  var NUTRIENTES = [
    { k: 'kcal', n: 'Energía', u: 'kcal', dec: 0 },
    { k: 'pr', n: 'Proteínas', u: 'g', dec: 1 },
    { k: 'hc', n: 'Carbohidratos', u: 'g', dec: 1 },
    { k: 'gr', n: 'Grasas', u: 'g', dec: 1 },
    { k: 'fi', n: 'Fibra', u: 'g', dec: 1 },
    { k: 'na', n: 'Sodio', u: 'mg', dec: 0 },
    { k: 'k', n: 'Potasio', u: 'mg', dec: 0 },
    { k: 'p', n: 'Fósforo', u: 'mg', dec: 0 },
    { k: 'ca', n: 'Calcio', u: 'mg', dec: 0 },
    { k: 'fe', n: 'Hierro', u: 'mg', dec: 1 },
    { k: 'va', n: 'Vitamina A', u: 'µg', dec: 0 },
    { k: 'vc', n: 'Vitamina C', u: 'mg', dec: 0 }
  ];

  function perfilPorDefecto() {
    return { nombre: '', etapa: 'e4', peso: 60, diabetes: false, potasioAlto: false, personalizado: false, metas: null };
  }

  /* Metas diarias según perfil (si el perfil trae metas personalizadas, se respetan). */
  function metasDiarias(perfil) {
    var e = ETAPAS[perfil.etapa] || ETAPAS.e4;
    var peso = Math.max(30, Math.min(200, Number(perfil.peso) || 60));
    var protKg = perfil.diabetes ? e.protKgDiab : e.protKg;
    var m = {
      kcal: Math.round(peso * 30),
      pr: Math.round(peso * protKg),
      na: e.na,
      k: perfil.potasioAlto ? Math.min(e.k, 2000) : e.k,
      p: e.p,
      ca: 1000,
      protKg: protKg
    };
    if (perfil.personalizado && perfil.metas) {
      ['kcal', 'pr', 'na', 'k', 'p'].forEach(function (x) {
        if (perfil.metas[x] > 0) m[x] = Number(perfil.metas[x]);
      });
    }
    return m;
  }

  /* Factor para la proteína principal según etapa */
  function factorProteina(perfil) {
    var e = ETAPAS[perfil.etapa] || ETAPAS.e4;
    return e.factorProt;
  }

  /* Ingredientes de la receta ajustados a la etapa y número de porciones */
  function ingredientesAjustados(receta, perfil, porciones) {
    var f = factorProteina(perfil);
    var escala = (porciones || receta.porciones) / receta.porciones;
    return receta.ing.map(function (row) {
      var flags = row[3] || '';
      var g = row[1] * escala * (flags.indexOf('p') >= 0 ? f : 1);
      return { id: row[0], g: g, medida: row[2], flags: flags, ajustado: flags.indexOf('p') >= 0 && f !== 1, info: window.INGREDIENTES[row[0]] };
    });
  }

  /* Nutrientes por PORCIÓN */
  function nutrientesPorcion(receta, perfil) {
    var tot = {};
    NUTRIENTES.forEach(function (n) { tot[n.k] = 0; });
    var f = factorProteina(perfil);
    receta.ing.forEach(function (row) {
      var info = window.INGREDIENTES[row[0]];
      if (!info) { console.warn('Ingrediente desconocido', row[0]); return; }
      var flags = row[3] || '';
      if (flags.indexOf('o') >= 0) return;
      var g = row[1] * (flags.indexOf('p') >= 0 ? f : 1);
      var r = g / 100;
      NUTRIENTES.forEach(function (n) {
        var v = info[n.k] * r;
        if (flags.indexOf('l') >= 0) {
          if (n.k === 'k') v *= 0.5;      // remojo + doble cocción: ~50% menos potasio (estimación conservadora)
          if (n.k === 'vc') v *= 0.5;     // se pierde vitamina C en el agua
          if (n.k === 'p') v *= 0.85;
        }
        tot[n.k] += v;
      });
    });
    NUTRIENTES.forEach(function (n) { tot[n.k] = tot[n.k] / receta.porciones; });
    return tot;
  }

  function comidaPrincipal(receta) { return receta.comidas[0]; }

  /* Evalúa la receta para el perfil: verde / amarillo / rojo, con motivos */
  function evaluar(receta, perfil, comida) {
    var e = ETAPAS[perfil.etapa] || ETAPAS.e4;
    var metas = metasDiarias(perfil);
    var nut = nutrientesPorcion(receta, perfil);
    comida = comida || comidaPrincipal(receta);
    var cm = COMIDAS[comida] || COMIDAS.almuerzo;
    var parte = cm.parte, partePr = cm.partePr;
    var esAcomp = receta.tags && receta.tags.indexOf('Acompañamiento') >= 0;
    if (esAcomp) { parte = parte * 0.6; partePr = partePr * 0.6; }
    var claves = e.dialisis ? ['k', 'p', 'na'] : ['pr', 'k', 'p', 'na'];
    var nombres = { pr: 'proteína', k: 'potasio', p: 'fósforo', na: 'sodio' };
    var peor = 0, motivos = [];
    // Diferencias absolutas pequeñas se ignoran (están dentro del margen de error de las tablas)
    var margen = { pr: 1.5, k: 100, p: 40, na: 100 };
    claves.forEach(function (c) {
      var presupuesto = metas[c] * (c === 'pr' ? partePr : parte);
      var ratio = nut[c] / presupuesto;
      if (nut[c] - presupuesto <= margen[c]) ratio = Math.min(ratio, 1);
      if (ratio > peor) peor = ratio;
      if (ratio > 1.1) motivos.push({ c: c, n: nombres[c], ratio: ratio, pctDia: nut[c] / metas[c] });
    });
    var nivel = peor <= 1.1 ? 'verde' : (peor <= 1.6 ? 'amarillo' : 'rojo');
    var bajaProt = e.dialisis && nut.pr < metas.pr * partePr * 0.6;
    return { nivel: nivel, motivos: motivos, nut: nut, metas: metas, parte: parte, partePr: partePr, bajaProt: bajaProt };
  }

  window.Nutri = {
    ETAPAS: ETAPAS, COMIDAS: COMIDAS, NUTRIENTES: NUTRIENTES,
    perfilPorDefecto: perfilPorDefecto, metasDiarias: metasDiarias, factorProteina: factorProteina,
    ingredientesAjustados: ingredientesAjustados, nutrientesPorcion: nutrientesPorcion, evaluar: evaluar
  };
})();
