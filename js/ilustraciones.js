/* Portadas sobrias para cada receta: color suave según la comida, ícono de línea
   e ingredientes principales en letra con serifa. Devuelve un SVG (400×300). */
(function () {
  var TONOS = {
    desayuno: { bg: '#efe8da', tinta: '#7d6034' },
    almuerzo: { bg: '#e2e8df', tinta: '#2f5a4c' },
    merienda: { bg: '#eee2da', tinta: '#8a5238' },
    cena: { bg: '#e0e3ea', tinta: '#44526d' },
    bebida: { bg: '#dfe9eb', tinta: '#33687a' }
  };
  var NOMBRE = { desayuno: 'Desayuno', almuerzo: 'Almuerzo', merienda: 'Merienda', cena: 'Cena', bebida: 'Bebida' };
  var ICONO = { desayuno: 'sol', almuerzo: 'cubiertos', merienda: 'taza', cena: 'luna', bebida: 'vaso' };

  var LEMA = {"pollo-limon-hierbas":"pollo · limón · hierbas",
    "fideos-pimenton-albahaca":"pimentón asado · albahaca",
    "merluza-costra-papas":"merluza · hierbas · papas",
    "carne-jugo-pure":"carne al jugo · puré",
    "zapallitos-rellenos":"zapallo italiano · gratinado",
    "arroz-salteado-pollo":"arroz · pollo · jengibre",
    "tortilla-papas":"papa · huevo · cebolla",
    "cerdo-romero-manzana":"cerdo · romero · manzana",
    "pollo-curry-coliflor":"pollo · curry · coliflor",
    "brochetas-pollo-cuscus":"brochetas · cuscús al limón",
    "hamburguesas-caseras":"hamburguesa · repollo",
    "sopa-pollo-fideos":"pollo · fideos · verduras",
    "crema-coliflor":"coliflor · zapallo italiano",
    "ensalada-pasta-pollo":"pasta · pollo · pepino",
    "risotto-champinones":"arroz · champiñones",
    "pescado-papillote":"pescado · limón · verduras",
    "fajitas-pollo":"pollo · pimentón · tortillas",
    "empanadas-pollo":"empanadas · pollo",
    "charquican-renal":"zapallo · papa · carne",
    "porotos-verdes-huevo":"porotos verdes · huevo",
    "polenta-pollo-pimenton":"polenta · pollo · pimentón",
    "lasana-zapallo-italiano":"zapallo italiano · ricota",
    "pollo-verduras-asadas":"pollo · verduras · romero",
    "albondigas-pimenton":"albóndigas · pimentón",
    "salmon-limon-pepino":"salmón · limón · pepino",
    "ensalada-repollo-zanahoria":"repollo · zanahoria · limón",
    "pure-papas-desmineralizado":"papa · doble cocción",
    "arepitas-pollo":"arepas · pollo desmechado",
    "omelette-claras-zapallito":"claras · zapallo italiano",
    "panqueques-claras-frutillas":"panqueques · frutillas · miel",
    "tostadas-ricota-mermelada":"pan · ricota · mermelada",
    "avena-manzana-canela":"avena · manzana · canela",
    "crepes-manzana":"crepes · manzana",
    "pan-casero-sin-sal":"pan casero · hierbas",
    "torrejas-canela":"pan · canela · arándanos",
    "copa-yogur-arandanos":"yogur · arándanos · avena",
    "revuelto-claras-pimenton":"claras · pimentón · pan",
    "bizcochuelo-limon":"bizcochuelo · limón",
    "galletas-mantequilla":"mantequilla · vainilla",
    "manzanas-asadas":"manzana · canela · miel",
    "compota-pera":"pera · canela",
    "gelatina-frutillas":"frutillas",
    "crema-maicena-vainilla":"vainilla · frambuesas",
    "arroz-con-leche":"arroz · canela",
    "brochetas-fruta":"fruta · miel · menta",
    "cabritas-canela":"cabritas · canela",
    "limonada-menta-jengibre":"limón · menta · jengibre",
    "agua-pepino-limon":"pepino · limón · menta",
    "te-helado-durazno":"té · durazno",
    "batido-frutillas":"frutillas · vainilla",
    "infusion-jengibre-limon":"jengibre · limón · miel",
    "agua-manzana-canela":"manzana · canela",
    "smoothie-pina-arandanos":"piña · arándanos"};

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function icono(r) {
    if (r.recipiente === 'vaso') return 'vaso';
    if (r.recipiente === 'taza') return 'taza';
    if (r.recipiente === 'bowl' || /^(sopa|crema-)/.test(r.id)) return 'sopa';
    return ICONO[r.comidas[0]] || 'cubiertos';
  }

  function principales(r) {
    var ING = window.INGREDIENTES, vistos = {};
    var lista = r.ing.filter(function (i) { var inf = ING[i[0]]; return inf && !inf.d && (i[3] || '').indexOf('o') < 0; })
      .sort(function (a, b) { return b[1] - a[1]; })
      .map(function (i) { return ING[i[0]].n.replace(/\s*\(.*\)/, '').replace(/^(pechuga|trutro|filete|lomo) de /i, '').toLowerCase(); })
      .filter(function (n) { if (vistos[n]) return false; vistos[n] = 1; return true; });
    var out = [];
    for (var k = 0; k < lista.length && out.length < 3; k++) {
      if ((out.concat(lista[k])).join(' · ').length > 30) break;
      out.push(lista[k]);
    }
    return out.join(' · ');
  }

  function generar(r) {
    var c = r.comidas[0], t = TONOS[c] || TONOS.almuerzo;
    var ico = window.ic(icono(r)).replace('<svg class="ic"', '<svg x="168" y="78" width="64" height="64"').replace('stroke-width="1.75"', 'stroke-width="1.1"').replace('stroke="currentColor"', 'stroke="' + t.tinta + '"');
    return '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(r.nombre) + '" preserveAspectRatio="xMidYMid slice">' +
      '<rect width="400" height="300" fill="' + t.bg + '"/>' +
      '<rect x="16" y="16" width="368" height="268" rx="6" fill="none" stroke="' + t.tinta + '" stroke-opacity=".18"/>' +
      ico +
      '<text x="200" y="200" text-anchor="middle" font-family="Iowan Old Style, Palatino Linotype, Palatino, Georgia, serif" font-style="italic" font-size="21" fill="' + t.tinta + '">' + esc(LEMA[r.id] || r.lema || principales(r)) + '</text>' +
      '<line x1="188" x2="212" y1="166" y2="166" stroke="' + t.tinta + '" stroke-opacity=".35"/>' +
      '</svg>';
  }

  var cache = {};
  window.Ilustracion = function (receta) {
    if (!cache[receta.id]) cache[receta.id] = generar(receta);
    return cache[receta.id];
  };
})();
