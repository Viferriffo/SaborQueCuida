/* Sabor que Cuida — lógica de la interfaz */
(function () {
  'use strict';
  var N = window.Nutri, R = window.RECETAS, ING = window.INGREDIENTES, ic = window.ic;
  var CLAVE = 'cocinaRenal.v1';
  var DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  var DIAS_C = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  var ORDEN_COMIDAS = ['desayuno', 'almuerzo', 'merienda', 'cena', 'bebida'];
  var COM_IC = { desayuno: 'sol', almuerzo: 'cubiertos', merienda: 'taza', cena: 'luna', bebida: 'vaso' };
  var NIVEL_TXT = { verde: 'Apta para tu etapa', amarillo: 'Con moderación', rojo: 'Poco recomendada' };
  var POR_ID = {};
  R.forEach(function (r) { POR_ID[r.id] = r; });

  // Tipos de líquido para el registro
  var LIQ_TIPOS = {
    agua: { n: 'Agua', ic: 'vaso' }, te: { n: 'Té o café', ic: 'taza' }, jugo: { n: 'Jugo o bebida', ic: 'vaso' },
    sopa: { n: 'Sopa o crema', ic: 'sopa' }, gelatina: { n: 'Gelatina o helado', ic: 'gota' }, hielo: { n: 'Hielo', ic: 'hielo' },
    pastillas: { n: 'Agua con pastillas', ic: 'pastilla' }, receta: { n: 'Preparación', ic: 'cubiertos' }, otro: { n: 'Otro', ic: 'gota' }
  };
  var LIQ_RAPIDOS = [
    ['agua', 'Vaso de agua', 200], ['agua', 'Vaso pequeño', 100], ['te', 'Taza de té o café', 150], ['jugo', 'Vaso de jugo', 200],
    ['sopa', 'Plato de sopa', 250], ['gelatina', 'Gelatina o helado', 125], ['pastillas', 'Sorbos con pastillas', 50], ['hielo', 'Hielo (4–5 cubos)', 30]
  ];

  // ---------------- Estado ----------------
  var est = cargar();
  function cargar() {
    var base = { perfil: N.perfilPorDefecto(), favs: [], plan: {}, despensa: [], compras: {}, personas: 1, bienvenida: false, liquidos: {} };
    try { var s = JSON.parse(localStorage.getItem(CLAVE)); if (s) { for (var k in base) if (s[k] === undefined) s[k] = base[k]; return s; } } catch (e) { }
    return base;
  }
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(est)); } catch (e) { } }

  var filtros = { q: '', comida: 'todas', nivel: 'todas', rapidas: false, veg: false, lact: false, favs: false, orden: 'recomendadas' };
  var diaMovil = (new Date().getDay() + 6) % 7;
  var liqFecha = claveFecha(new Date());

  // ---------------- Utilidades ----------------
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function num(v, d) { return Number(v).toLocaleString('es-CL', { maximumFractionDigits: d || 0, minimumFractionDigits: 0 }); }
  function etapa() { return N.ETAPAS[est.perfil.etapa] || N.ETAPAS.e4; }
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('ver'); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('ver'); }, 2600); }
  function esFav(id) { return est.favs.indexOf(id) >= 0; }
  function toggleFav(id) {
    var i = est.favs.indexOf(id);
    if (i >= 0) est.favs.splice(i, 1); else est.favs.push(id);
    guardar();
    toast(i >= 0 ? 'Quitada de favoritas' : 'Guardada en favoritas');
    return i < 0;
  }
  function evalR(r, comida) { return N.evaluar(r, est.perfil, comida); }
  function semBadge(nivel) { return '<span class="sem ' + nivel + '">' + NIVEL_TXT[nivel] + '</span>'; }
  function comidasTxt(r) { return r.comidas.map(function (c) { return N.COMIDAS[c].nombre; }).join(' · '); }
  function cabecera(ceja, titulo, texto, acciones) {
    return '<div class="cab"><div>' + (ceja ? '<div class="ceja">' + ceja + '</div>' : '') + '<h1>' + titulo + '</h1>' + (texto ? '<p>' + texto + '</p>' : '') + '</div>' + (acciones ? '<div class="fila no-imp">' + acciones + '</div>' : '') + '</div>';
  }
  function claveFecha(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function fechaDeClave(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function sumarDias(k, n) { var d = fechaDeClave(k); d.setDate(d.getDate() + n); return claveFecha(d); }
  function hoyClave() { return claveFecha(new Date()); }

  // ---------------- Navegación ----------------
  var VISTAS = { recetas: vRecetas, despensa: vDespensa, menu: vMenu, liquidos: vLiquidos, compras: vCompras, guia: vGuia, perfil: vPerfil };
  function ruta() {
    var v = (location.hash || '#recetas').slice(1);
    if (!VISTAS[v]) v = 'recetas';
    $$('.vista').forEach(function (s) { s.classList.toggle('activa', s.id === 'v-' + v); });
    $$('.tabs a').forEach(function (a) { a.classList.toggle('activa', a.dataset.v === v); if (a.dataset.v === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    VISTAS[v]();
    chip();
  }
  function rerender() { ruta(); }
  function chip() {
    var e = etapa();
    $('#perfilChip').innerHTML = ic('estetoscopio') + esc(e.corto) + ' · ' + num(est.perfil.peso) + ' kg' + (est.perfil.diabetes ? ' · Diabetes' : '');
  }
  function iconosEstaticos() {
    $$('[data-ic]').forEach(function (el) { el.insertAdjacentHTML('afterbegin', ic(el.dataset.ic)); });
  }

  // ---------------- Tarjeta de receta ----------------
  function tarjeta(r, extra) {
    var ev = evalR(r), n = ev.nut, f = esFav(r.id);
    return '<article class="rc" tabindex="0" role="button" data-abrir="' + r.id + '" aria-label="' + esc(r.nombre) + ', ' + NIVEL_TXT[ev.nivel] + '">' +
      '<div class="rc-img">' + window.Ilustracion(r) + semBadge(ev.nivel) +
      '<button class="fav" type="button" data-fav="' + r.id + '" aria-label="' + (f ? 'Quitar de favoritas' : 'Guardar en favoritas') + '" aria-pressed="' + f + '">' + ic('corazon') + '</button></div>' +
      '<div class="rc-txt"><div class="rc-tipo">' + comidasTxt(r) + '</div><h3>' + esc(r.nombre) + '</h3>' +
      '<div class="rc-meta"><span>' + ic('reloj') + r.tiempo + ' min</span><span>' + ic('personas') + r.porciones + ' porc.</span></div>' +
      (extra || '') +
      '<div class="mini-nut" title="Por porción">' +
      '<div><b>' + num(n.pr, 1) + '</b><small>Proteína g</small></div>' +
      '<div><b>' + num(n.k) + '</b><small>Potasio mg</small></div>' +
      '<div><b>' + num(n.p) + '</b><small>Fósforo mg</small></div>' +
      '<div><b>' + num(n.na) + '</b><small>Sodio mg</small></div></div></div></article>';
  }
  function enlazarTarjetas(cont) {
    $$('[data-fav]', cont).forEach(function (b) {
      b.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var on = toggleFav(b.dataset.fav);
        b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Quitar de favoritas' : 'Guardar en favoritas');
        if (filtros.favs && location.hash.indexOf('recetas') >= 0) vRecetas();
      });
    });
    $$('[data-abrir]', cont).forEach(function (c) {
      c.addEventListener('click', function () { abrirReceta(c.dataset.abrir); });
      c.addEventListener('keydown', function (ev) { if (ev.target === c && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); abrirReceta(c.dataset.abrir); } });
    });
  }

  // ---------------- Vista: Recetas ----------------
  function filtrarRecetas() {
    var q = norm(filtros.q.trim());
    var orden = { verde: 0, amarillo: 1, rojo: 2 };
    var lista = R.filter(function (r) {
      if (filtros.comida !== 'todas' && r.comidas.indexOf(filtros.comida) < 0) return false;
      if (filtros.rapidas && r.tiempo > 20) return false;
      if (filtros.veg && !(r.tags || []).some(function (t) { return t === 'Vegetariano' || t === 'Vegano'; })) return false;
      if (filtros.lact && r.ing.some(function (i) { return ING[i[0]].c === 'lacteos' && i[0] !== 'leche_almendra' && i[0] !== 'leche_arroz' && (i[3] || '').indexOf('o') < 0; })) return false;
      if (filtros.favs && !esFav(r.id)) return false;
      var nivel = evalR(r, filtros.comida !== 'todas' ? filtros.comida : null).nivel;
      if (filtros.nivel === 'verde' && nivel !== 'verde') return false;
      if (filtros.nivel === 'va' && nivel === 'rojo') return false;
      if (q) {
        var txt = norm(r.nombre + ' ' + r.desc + ' ' + (r.tags || []).join(' ') + ' ' + r.ing.map(function (i) { return ING[i[0]].n; }).join(' '));
        if (q.split(/\s+/).some(function (w) { return txt.indexOf(w) < 0; })) return false;
      }
      return true;
    });
    var key = { k: 'k', p: 'p', pr: 'pr', na: 'na' }[filtros.orden];
    lista.sort(function (a, b) {
      if (filtros.orden === 'tiempo') return a.tiempo - b.tiempo;
      if (filtros.orden === 'nombre') return a.nombre.localeCompare(b.nombre);
      if (key) return evalR(a).nut[key] - evalR(b).nut[key];
      return orden[evalR(a).nivel] - orden[evalR(b).nivel];
    });
    return lista;
  }
  function vRecetas() {
    var v = $('#v-recetas');
    if (!v.dataset.listo) {
      v.innerHTML =
        '<div class="portada"><div><div class="ceja" id="fechaHoy"></div><h1 id="saludo"></h1>' +
        '<p>Recetas sin sal agregada, con técnicas para bajar el potasio y porciones de proteína ajustadas a tu etapa. Cada plato indica si es apto para ti.</p></div>' +
        '<div class="busca"><div class="busca-campo">' + ic('buscar') + '<input class="input" id="q" type="search" placeholder="Buscar por plato o ingrediente" aria-label="Buscar recetas"></div>' +
        '<button class="btn sec" id="sorpresa" type="button">' + ic('destellos') + 'Sugerir una</button></div></div>' +
        '<div class="filtros">' +
        '<div class="grupo"><span>Comida</span><div class="chips" id="fComida"></div></div>' +
        '<div class="grupo"><span>Mostrar</span><div class="chips" id="fNivel"></div></div>' +
        '<div class="grupo"><span>Filtros</span><div class="chips" id="fMas"></div>' +
        '<label class="sub" style="margin-left:auto;font-size:.9rem">Ordenar por <select class="select" id="fOrden">' +
        '<option value="recomendadas">Más aptas primero</option><option value="k">Menos potasio</option><option value="p">Menos fósforo</option><option value="pr">Menos proteína</option><option value="na">Menos sodio</option><option value="tiempo">Más rápidas</option><option value="nombre">Nombre (A–Z)</option></select></label></div>' +
        '</div><p class="conteo" id="conteo"></p><div class="grilla" id="grilla"></div>';
      v.dataset.listo = '1';
      $('#q').addEventListener('input', function (e) { filtros.q = e.target.value; pintar(); });
      $('#fOrden').addEventListener('change', function (e) { filtros.orden = e.target.value; pintar(); });
      $('#sorpresa').addEventListener('click', function () {
        var pool = R.filter(function (r) { return (filtros.comida === 'todas' || r.comidas.indexOf(filtros.comida) >= 0) && evalR(r).nivel === 'verde'; });
        if (!pool.length) pool = R;
        abrirReceta(pool[Math.floor(Math.random() * pool.length)].id);
      });
    }
    var ahora = new Date(), h = ahora.getHours();
    $('#fechaHoy').textContent = ahora.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#saludo').textContent = (h < 12 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches') + (est.perfil.nombre ? ', ' + est.perfil.nombre : '') + '. ¿Qué cocinamos hoy?';
    var com = [['todas', 'Todas']].concat(ORDEN_COMIDAS.map(function (c) { return [c, N.COMIDAS[c].nombre]; }));
    $('#fComida').innerHTML = com.map(function (c) { return '<button class="chip" type="button" data-c="' + c[0] + '" aria-pressed="' + (filtros.comida === c[0]) + '">' + (c[0] !== 'todas' ? ic(COM_IC[c[0]]) : '') + c[1] + '</button>'; }).join('');
    $('#fNivel').innerHTML = [['todas', 'Todas', ''], ['verde', 'Solo aptas para mi etapa', '<span class="punto verde"></span>'], ['va', 'Aptas y con moderación', '<span class="punto verde"></span><span class="punto amarillo"></span>']].map(function (c) { return '<button class="chip" type="button" data-n="' + c[0] + '" aria-pressed="' + (filtros.nivel === c[0]) + '">' + c[2] + c[1] + '</button>'; }).join('');
    $('#fMas').innerHTML = [['rapidas', 'Rápidas (≤ 20 min)', 'rayo'], ['veg', 'Vegetarianas', 'hoja'], ['lact', 'Sin lácteos', 'prohibido'], ['favs', 'Favoritas', 'corazon']].map(function (c) { return '<button class="chip" type="button" data-m="' + c[0] + '" aria-pressed="' + !!filtros[c[0]] + '">' + ic(c[2]) + c[1] + '</button>'; }).join('');
    $$('#fComida .chip').forEach(function (b) { b.onclick = function () { filtros.comida = b.dataset.c; vRecetas(); }; });
    $$('#fNivel .chip').forEach(function (b) { b.onclick = function () { filtros.nivel = b.dataset.n; vRecetas(); }; });
    $$('#fMas .chip').forEach(function (b) { b.onclick = function () { filtros[b.dataset.m] = !filtros[b.dataset.m]; vRecetas(); }; });
    pintar();
    function pintar() {
      var lista = filtrarRecetas();
      $('#conteo').textContent = lista.length + (lista.length === 1 ? ' receta' : ' recetas') + ' · evaluadas para ' + etapa().corto + ' · valores por porción';
      $('#grilla').innerHTML = lista.length ? lista.map(function (r) { return tarjeta(r); }).join('') :
        '<div class="vacio" style="grid-column:1/-1">' + ic('buscar') + '<p>No encontramos recetas con esos filtros.<br>Prueba quitando alguno.</p></div>';
      enlazarTarjetas($('#grilla'));
    }
  }

  // ---------------- Modal ----------------
  var ultimoFoco = null;
  function abrirModal(html, chica) {
    ultimoFoco = document.activeElement;
    $('#modalCuerpo').innerHTML = html;
    $('.modal-caja').classList.toggle('chica', !!chica);
    $('#modal').hidden = false;
    document.body.classList.add('sin-scroll');
    $('.modal-caja').scrollTop = 0;
    setTimeout(function () { var f = $('.modal-x'); if (f && !f.hidden) f.focus(); }, 30);
  }
  function cerrarModal() {
    $('#modal').hidden = true;
    document.body.classList.remove('sin-scroll');
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-cerrar]') && est.bienvenida) cerrarModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#modal').hidden && est.bienvenida && !$('#modoCocina')) cerrarModal(); });

  // ---------------- Detalle de receta ----------------
  function textoMotivos(ev) {
    return ev.motivos.map(function (m) {
      var u = m.c === 'pr' ? ' g' : ' mg';
      return '<li><b>' + m.n.charAt(0).toUpperCase() + m.n.slice(1) + ':</b> ' + num(ev.nut[m.c], m.c === 'pr' ? 1 : 0) + u + ' por porción (' + num(m.pctDia * 100) + '% de tu meta diaria)</li>';
    }).join('');
  }
  function abrirReceta(id) {
    var r = POR_ID[id]; if (!r) return;
    var e = etapa(), ev = evalR(r), n = ev.nut, m = ev.metas;
    var porc = r.porciones;
    var comidaN = N.COMIDAS[r.comidas[0]].nombre.toLowerCase();
    var tieneLix = r.ing.some(function (i) { return (i[3] || '').indexOf('l') >= 0; });
    var fP = N.factorProteina(est.perfil);
    var tieneP = r.ing.some(function (i) { return (i[3] || '').indexOf('p') >= 0; });
    var azucar = r.ing.reduce(function (a, i) { return a + ((i[0] === 'azucar' || i[0] === 'miel' || i[0] === 'mermelada') ? i[1] : 0); }, 0) / r.porciones;

    var aviso = '';
    if (ev.nivel === 'verde') aviso = '<b>' + ic('check') + 'Apta para ' + esc(e.corto) + '.</b> Esta porción encaja bien en tu ' + comidaN + ' según tus metas diarias.';
    else if (ev.nivel === 'amarillo') aviso = '<b>' + ic('alerta') + 'Con moderación en ' + esc(e.corto) + '.</b> Supera un poco lo ideal para un ' + comidaN + ':<ul>' + textoMotivos(ev) + '</ul><p style="margin:8px 0 0">Puedes comerla si el resto del día es más liviano en ese nutriente, o servir una porción algo más pequeña.</p>';
    else aviso = '<b>' + ic('prohibido') + 'Poco recomendada para ' + esc(e.corto) + '.</b> Aporta bastante:<ul>' + textoMotivos(ev) + '</ul><p style="margin:8px 0 0">Mejor elige otra opción o consulta con tu nutricionista cómo adaptarla.</p>';

    var notas = '';
    if (tieneP && fP !== 1) notas += '<div class="nota dial">' + ic('balanza') + '<b>Proteína ajustada a tu etapa:</b> ' + (e.dialisis ? 'en diálisis necesitas más proteína, así que la carne, pollo, pescado o claras están multiplicados ×' + num(fP, 1) + '.' : 'en etapas 1–2 la proteína es menos restringida: la cantidad está multiplicada ×' + num(fP, 1) + '.') + ' Los ingredientes marcados como <span class="tag-aj">ajustado</span> ya tienen esa cantidad.</div>';
    if (tieneLix) notas += '<div class="nota agua">' + ic('gota') + '<b>Desmineralización:</b> ' + esc(e.lix) + ' Los valores de potasio ya consideran este paso (≈50% menos en los ingredientes marcados).</div>';
    if (r.liquido && limiteLiq().ml > 0) notas += '<div class="nota agua">' + ic('gota') + '<b>Líquidos:</b> cada porción aporta ~' + r.liquido + ' ml. <button class="btn chico sec" type="button" id="dLiq" style="margin-left:6px">Registrar ' + r.liquido + ' ml hoy</button></div>';
    if (e.dialisis && r.notas && r.notas.dialisis) notas += '<div class="nota dial">' + ic('estetoscopio') + '<b>En diálisis:</b> ' + esc(r.notas.dialisis) + '</div>';
    if (ev.bajaProt && !(r.notas && r.notas.dialisis)) notas += '<div class="nota dial">' + ic('estetoscopio') + '<b>En diálisis:</b> esta preparación es baja en proteína para tus necesidades. Acompáñala con una porción de pollo, pescado, carne o claras de huevo.</div>';
    if (est.perfil.diabetes && azucar >= 10) notas += '<div class="nota">' + ic('info') + '<b>Diabetes:</b> aporta unos ' + num(azucar) + ' g de azúcar o miel por porción. Consulta si puedes usar endulzante sin calorías (evita los que contienen potasio o fósforo).</div>';

    var f = esFav(r.id);
    var html =
      '<div class="det-hero"><div class="det-img">' + window.Ilustracion(r) + '</div>' +
      '<div class="det-cab"><div class="fila">' + semBadge(ev.nivel) + (r.tags || []).slice(0, 3).map(function (t) { return '<span class="etiqueta">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="rc-tipo">' + comidasTxt(r) + '</div>' +
      '<h2 id="modalTitulo">' + esc(r.nombre) + '</h2>' +
      '<div class="rc-meta"><span>' + ic('reloj') + r.tiempo + ' min</span><span>' + ic('grafico') + esc(r.dificultad) + '</span><span>' + ic('personas') + r.porciones + ' porciones</span></div>' +
      '<p>' + esc(r.desc) + '</p>' +
      '<button class="btn grande no-imp" type="button" id="dCocina" style="align-self:flex-start">' + ic('chef') + 'Empezar a cocinar</button>' +
      '<div class="fila no-imp"><button class="btn sec chico" type="button" id="dPlan">' + ic('menu') + 'Agregar al menú</button>' +
      '<button class="btn sec chico" type="button" id="dFav" aria-pressed="' + f + '">' + ic('corazon') + '<span>' + (f ? 'En favoritas' : 'Favorita') + '</span></button>' +
      '<button class="btn sec chico" type="button" id="dImp">' + ic('imprimir') + 'Imprimir</button></div></div></div>' +
      '<div class="det-cuerpo"><div>' +
      '<div class="aviso-etapa ' + ev.nivel + '" style="margin:22px 0 12px">' + aviso + '</div>' + notas +
      '<div class="fila entre" style="margin:22px 0 4px"><h3 style="margin:0">' + ic('despensa') + 'Ingredientes</h3>' +
      '<div class="porc no-imp" aria-label="Porciones"><button type="button" id="pMenos" aria-label="Menos porciones">' + ic('menos') + '</button><span id="pNum"></span><button type="button" id="pMas" aria-label="Más porciones">' + ic('mas') + '</button></div></div>' +
      '<ul class="ing-lista" id="ingLista"></ul>' +
      '<p class="sub" style="font-size:.84rem;margin-top:8px">Ninguna receta lleva sal. Agua, aceite y especias se consideran de despensa.</p>' +
      '<h3 style="margin-top:26px">' + ic('grafico') + 'Nutrientes por porción</h3><div class="nut">' + tablaNut(n, m, ev) + '</div>' +
      '</div><div>' +
      '<h3 style="margin-top:22px">' + ic('chef') + 'Preparación</h3><ol class="pasos">' +
      r.pasos.map(function (p) { var lx = /^(desmineraliz|doble cocci)/i.test(p); return '<li' + (lx ? ' class="lix"' : '') + '>' + (lx ? '<span class="lix-t">Paso para bajar el potasio</span>' : '') + esc(p) + '</li>'; }).join('') + '</ol>' +
      (r.consejos && r.consejos.length ? '<h3 style="margin-top:12px">' + ic('guia') + 'Consejos renales</h3><ul class="consejos">' + r.consejos.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') +
      '</div></div>';
    abrirModal(html);

    function pintarIng() {
      $('#pNum').textContent = porc + (porc === 1 ? ' porción' : ' porciones');
      var ings = N.ingredientesAjustados(r, est.perfil, porc);
      $('#ingLista').innerHTML = ings.map(function (i, k) {
        var g = i.g, cant;
        if (i.id === 'agua' || (i.info.c === 'lacteos' && i.info.f === 'liquido') || i.id === 'te') cant = num(Math.round(g / 5) * 5) + ' ml';
        else cant = g < 10 ? num(g, 1) + ' g' : num(Math.round(g)) + ' g';
        var med = (porc === r.porciones && !i.ajustado) ? i.medida : (i.ajustado ? 'cantidad ajustada a tu etapa' : 'ajustado a ' + porc + ' porc. (original: ' + i.medida + ' para ' + r.porciones + ')');
        return '<li><input type="checkbox" id="ing' + k + '"><label for="ing' + k + '"><span class="cant">' + cant + '</span> · ' + esc(i.info.n) +
          (i.ajustado ? '<span class="tag-aj">ajustado</span>' : '') + (i.flags.indexOf('l') >= 0 ? '<span class="tag-lix">desmineralizar</span>' : '') + (i.flags.indexOf('o') >= 0 ? ' <span class="etiqueta">opcional</span>' : '') +
          '<br><span class="med">' + esc(med) + '</span></label></li>';
      }).join('');
      $$('#ingLista input').forEach(function (c) { c.onchange = function () { c.closest('li').classList.toggle('hecho', c.checked); }; });
    }
    pintarIng();
    $('#pMenos').onclick = function () { if (porc > 1) { porc--; pintarIng(); } };
    $('#pMas').onclick = function () { if (porc < 12) { porc++; pintarIng(); } };
    $('#dFav').onclick = function () { var on = toggleFav(r.id); this.setAttribute('aria-pressed', on); $('span', this).textContent = on ? 'En favoritas' : 'Favorita'; rerender(); };
    $('#dImp').onclick = function () { document.body.classList.add('imp-modal'); window.print(); setTimeout(function () { document.body.classList.remove('imp-modal'); }, 500); };
    $('#dPlan').onclick = function () { elegirDia(r); };
    $('#dCocina').onclick = function () { window.ModoCocina.abrir(r, N.ingredientesAjustados(r, est.perfil, porc), porc); };
    if ($('#dLiq')) $('#dLiq').onclick = function () { registrarLiq(r.liquido, 'receta', hoyClave(), r.nombre); this.disabled = true; this.textContent = 'Registrado'; toast(r.liquido + ' ml registrados en Líquidos'); };
  }

  function tablaNut(n, m, ev) {
    function fila(k, nombre, u, dec, parte) {
      var pct = n[k] / m[k], ratio = n[k] / (m[k] * parte);
      var cls = ratio <= 1.1 ? '' : ratio <= 1.6 ? 'amarillo' : 'rojo';
      if (k === 'kcal') cls = '';
      return '<div class="nut-fila"><span>' + nombre + '</span><span class="val">' + num(n[k], dec) + ' ' + u + '</span>' +
        '<div class="barra"><i class="' + cls + '" style="width:' + Math.min(100, pct * 100).toFixed(1) + '%"></i></div>' +
        '<span class="nut-pct">' + num(pct * 100) + '% de tu meta diaria (' + num(m[k]) + ' ' + u + ')</span></div>';
    }
    return fila('kcal', 'Energía', 'kcal', 0, ev.parte) + fila('pr', 'Proteínas', 'g', 1, ev.partePr) + fila('na', 'Sodio', 'mg', 0, ev.parte) + fila('k', 'Potasio', 'mg', 0, ev.parte) + fila('p', 'Fósforo', 'mg', 0, ev.parte) +
      '<h4 style="margin:16px 0 0;font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:var(--tenue)">Otros nutrientes, vitaminas y minerales</h4><div class="nut-grid">' +
      [['hc', 'Carbohidratos', 'g', 1], ['gr', 'Grasas', 'g', 1], ['fi', 'Fibra', 'g', 1], ['ca', 'Calcio', 'mg', 0], ['fe', 'Hierro', 'mg', 1], ['va', 'Vitamina A', 'µg', 0], ['vc', 'Vitamina C', 'mg', 0]]
        .map(function (x) { return '<div><small>' + x[1] + '</small><b>' + num(n[x[0]], x[3]) + ' ' + x[2] + '</b></div>'; }).join('') + '</div>' +
      '<p class="sub" style="font-size:.78rem;margin:10px 0 0">Estimación según tablas USDA/BEDCA. Las barras se marcan en ámbar o rojo cuando la porción supera lo que corresponde a esa comida.</p>';
  }

  function elegirDia(r) {
    var c0 = r.comidas[0];
    var hoy = (new Date().getDay() + 6) % 7;
    var html = '<div class="modal-in"><div class="ceja">Agregar al menú</div><h2 id="modalTitulo">' + esc(r.nombre) + '</h2>' +
      '<div class="form-g" style="margin-top:16px"><label>Día</label><div class="chips" id="eDia">' + DIAS.map(function (d, i) { return '<button class="chip" type="button" data-d="' + i + '" aria-pressed="' + (i === hoy) + '">' + d + (i === hoy ? ' (hoy)' : '') + '</button>'; }).join('') + '</div></div>' +
      '<div class="form-g"><label>Comida</label><div class="chips" id="eCom">' + ORDEN_COMIDAS.map(function (c) { return '<button class="chip" type="button" data-c="' + c + '" aria-pressed="' + (c === c0) + '">' + ic(COM_IC[c]) + N.COMIDAS[c].nombre + '</button>'; }).join('') + '</div></div>' +
      '<div class="fila"><button class="btn" type="button" id="eOk">Agregar</button><button class="btn sec" type="button" data-cerrar>Cancelar</button></div></div>';
    abrirModal(html, true);
    var dia = hoy, com = c0;
    $$('#eDia .chip').forEach(function (b) { b.onclick = function () { dia = +b.dataset.d; $$('#eDia .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }; });
    $$('#eCom .chip').forEach(function (b) { b.onclick = function () { com = b.dataset.c; $$('#eCom .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }; });
    $('#eOk').onclick = function () {
      agregarPlan(dia, com, r.id);
      cerrarModal();
      toast('Agregada al ' + DIAS[dia].toLowerCase() + ' (' + N.COMIDAS[com].nombre.toLowerCase() + ')');
      rerender();
    };
  }

  // ---------------- Plan semanal ----------------
  function celda(d, c) { est.plan[d] = est.plan[d] || {}; est.plan[d][c] = est.plan[d][c] || []; return est.plan[d][c]; }
  function agregarPlan(d, c, id) { celda(d, c).push(id); guardar(); }

  function sugerirSemana() {
    var usos = {};
    for (var d = 0; d < 7; d++) ORDEN_COMIDAS.forEach(function (c) { celda(d, c).forEach(function (id) { usos[id] = (usos[id] || 0) + 1; }); });
    var llenadas = 0;
    for (var d2 = 0; d2 < 7; d2++) {
      ['desayuno', 'almuerzo', 'merienda', 'cena'].forEach(function (c) {
        if (celda(d2, c).length) return;
        var cand = R.filter(function (r) { return r.comidas.indexOf(c) >= 0 && (r.tags || []).indexOf('Acompañamiento') < 0 && evalR(r, c).nivel === 'verde'; });
        if (!cand.length) cand = R.filter(function (r) { return r.comidas.indexOf(c) >= 0 && evalR(r, c).nivel !== 'rojo'; });
        if (!cand.length) return;
        var minU = Math.min.apply(null, cand.map(function (r) { return usos[r.id] || 0; }));
        var pool = cand.filter(function (r) { return (usos[r.id] || 0) === minU; });
        var alm = celda(d2, 'almuerzo');
        var pool2 = pool.filter(function (r) { return alm.indexOf(r.id) < 0; });
        if (pool2.length) pool = pool2;
        var elegido = pool[Math.floor(Math.random() * pool.length)];
        celda(d2, c).push(elegido.id);
        usos[elegido.id] = (usos[elegido.id] || 0) + 1;
        llenadas++;
      });
    }
    guardar();
    return llenadas;
  }

  function totalesDia(d) {
    var t = { kcal: 0, pr: 0, na: 0, k: 0, p: 0, liq: 0, n: 0 };
    ORDEN_COMIDAS.forEach(function (c) {
      celda(d, c).forEach(function (id) {
        var r = POR_ID[id]; if (!r) return;
        var nu = N.nutrientesPorcion(r, est.perfil);
        ['kcal', 'pr', 'na', 'k', 'p'].forEach(function (k) { t[k] += nu[k]; });
        t.liq += r.liquido || 0; t.n++;
      });
    });
    return t;
  }

  function miniPlan(d, c) {
    return celda(d, c).map(function (id, i) {
      var r = POR_ID[id]; if (!r) return '';
      return '<div class="mini ' + evalR(r, c).nivel + '"><div class="th">' + window.Ilustracion(r) + '</div><span class="nom" data-abrir-p="' + id + '" tabindex="0" role="button">' + esc(r.nombre) + '</span>' +
        '<button class="q" type="button" data-q="' + d + '|' + c + '|' + i + '" aria-label="Quitar ' + esc(r.nombre) + '">' + ic('x') + '</button></div>';
    }).join('') + '<button class="agregar" type="button" data-add="' + d + '|' + c + '">' + ic('mas') + 'Agregar</button>';
  }

  function vMenu() {
    var v = $('#v-menu'), e = etapa(), m = N.metasDiarias(est.perfil);
    var hoy = (new Date().getDay() + 6) % 7;
    var html = cabecera('Planificación', 'Menú semanal', 'Cada receta cuenta como una porción para la persona con ERC. El borde de color indica si es apta para ' + esc(e.corto) + '.',
      '<button class="btn" type="button" id="mSug">' + ic('destellos') + 'Sugerir semana</button><button class="btn sec" type="button" id="mImp">' + ic('imprimir') + 'Imprimir</button><a class="btn sec" href="#compras">' + ic('compras') + 'Lista de compras</a><button class="btn peligro" type="button" id="mVac">Vaciar</button>');
    html += '<div class="semana"><div></div>' + DIAS.map(function (d, i) { return '<div class="sem-cab' + (i === hoy ? ' hoy' : '') + '">' + d + '</div>'; }).join('');
    ORDEN_COMIDAS.forEach(function (c) {
      html += '<div class="sem-com">' + ic(COM_IC[c]) + N.COMIDAS[c].nombre + '</div>';
      for (var d = 0; d < 7; d++) html += '<div class="celda">' + miniPlan(d, c) + '</div>';
    });
    html += '</div>';
    html += '<div class="dias-mov no-imp">' + DIAS_C.map(function (d, i) { return '<button class="chip" type="button" data-dm="' + i + '" aria-pressed="' + (i === diaMovil) + '">' + d + '</button>'; }).join('') + '</div>' +
      '<div class="semana-movil">' + ORDEN_COMIDAS.map(function (c) { return '<h3 style="margin:12px 0 6px;display:flex;gap:8px;align-items:center">' + ic(COM_IC[c]) + N.COMIDAS[c].nombre + '</h3><div class="celda">' + miniPlan(diaMovil, c) + '</div>'; }).join('') + '</div>';
    html += '<h2 style="margin-top:34px">Totales por día <small class="sub" style="font-family:var(--sans);font-size:.88rem;font-weight:500">comparados con tus metas (' + esc(e.corto) + ')</small></h2><div class="totales">';
    for (var d3 = 0; d3 < 7; d3++) {
      var t = totalesDia(d3);
      html += '<div class="tot-dia"><h4>' + DIAS[d3] + '</h4>' + (t.n ? [['kcal', 'Energía', 'kcal', 0], ['pr', 'Proteína', 'g', 1], ['na', 'Sodio', 'mg', 0], ['k', 'Potasio', 'mg', 0], ['p', 'Fósforo', 'mg', 0]].map(function (x) {
        var pct = t[x[0]] / m[x[0]];
        var cls = x[0] === 'kcal' ? '' : (pct <= 1.05 ? '' : pct <= 1.25 ? 'amarillo' : 'rojo');
        if (x[0] === 'pr' && e.dialisis) cls = pct < 0.8 ? 'amarillo' : '';
        return '<div class="fila entre"><span>' + x[1] + '</span><b>' + num(t[x[0]], x[3]) + ' / ' + num(m[x[0]]) + '</b></div><div class="barra"><i class="' + cls + '" style="width:' + Math.min(100, pct * 100) + '%"></i></div>';
      }).join('') + (t.liq ? '<div class="fila entre"><span>Líquido en platos</span><b>' + num(t.liq) + ' ml</b></div>' : '') : '<p class="sub">Sin comidas planificadas.</p>') + '</div>';
    }
    html += '</div><p class="sub" style="font-size:.84rem;margin-top:10px">Las calorías suelen quedar bajo la meta porque no incluyen el pan, aceite, azúcar o frutas extra del día. En etapas 3–5 es importante comer suficientes calorías (arroz, pastas, pan sin sal, aceites) para no perder peso.' + (e.dialisis ? ' En diálisis la barra de proteína se marca en ámbar si no alcanzas el 80% de tu meta.' : '') + '</p>';
    v.innerHTML = html;

    $$('[data-add]', v).forEach(function (b) { b.onclick = function () { var p = b.dataset.add.split('|'); elegirReceta(+p[0], p[1]); }; });
    $$('[data-q]', v).forEach(function (b) { b.onclick = function () { var p = b.dataset.q.split('|'); celda(+p[0], p[1]).splice(+p[2], 1); guardar(); vMenu(); }; });
    $$('[data-abrir-p]', v).forEach(function (s) { s.onclick = function () { abrirReceta(s.dataset.abrirP); }; s.onkeydown = function (ev) { if (ev.key === 'Enter') abrirReceta(s.dataset.abrirP); }; });
    $$('[data-dm]', v).forEach(function (b) { b.onclick = function () { diaMovil = +b.dataset.dm; vMenu(); }; });
    $('#mSug').onclick = function () { var n = sugerirSemana(); vMenu(); toast(n ? 'Agregamos ' + n + ' comidas aptas para ' + e.corto : 'Tu semana ya está completa. Vacía algunos espacios para recibir sugerencias.'); };
    $('#mVac').onclick = function () { if (confirm('¿Vaciar todo el menú de la semana?')) { est.plan = {}; est.compras = {}; guardar(); vMenu(); toast('Menú vaciado'); } };
    $('#mImp').onclick = function () { window.print(); };
  }

  function elegirReceta(d, c) {
    var html = '<div class="modal-in"><div class="ceja">' + DIAS[d] + '</div><h2 id="modalTitulo">' + N.COMIDAS[c].nombre + '</h2>' +
      '<div class="busca-campo">' + ic('buscar') + '<input class="input" id="pkQ" type="search" placeholder="Buscar receta" aria-label="Buscar receta"></div>' +
      '<label class="check" style="margin-top:10px"><input type="checkbox" id="pkTodas"> Mostrar también recetas de otras comidas</label>' +
      '<div class="picker-lista" id="pkLista"></div></div>';
    abrirModal(html, true);
    var orden = { verde: 0, amarillo: 1, rojo: 2 };
    function pintar() {
      var q = norm($('#pkQ').value), todas = $('#pkTodas').checked;
      var lista = R.filter(function (r) { return (todas || r.comidas.indexOf(c) >= 0) && (!q || norm(r.nombre + ' ' + r.ing.map(function (i) { return ING[i[0]].n; }).join(' ')).indexOf(q) >= 0); })
        .sort(function (a, b) { return orden[evalR(a, c).nivel] - orden[evalR(b, c).nivel] || a.nombre.localeCompare(b.nombre); });
      $('#pkLista').innerHTML = lista.map(function (r) {
        var ev = evalR(r, c);
        return '<button class="pick" type="button" data-pk="' + r.id + '"><div class="th">' + window.Ilustracion(r) + '</div><div><b>' + esc(r.nombre) + '</b><br><small>' + r.tiempo + ' min · Prot ' + num(ev.nut.pr, 1) + ' g · K ' + num(ev.nut.k) + ' mg · P ' + num(ev.nut.p) + ' mg</small></div>' + semBadge(ev.nivel) + '</button>';
      }).join('') || '<p class="sub">Sin resultados.</p>';
      $$('[data-pk]').forEach(function (b) { b.onclick = function () { agregarPlan(d, c, b.dataset.pk); cerrarModal(); rerender(); toast('Agregada al menú'); }; });
    }
    $('#pkQ').oninput = pintar; $('#pkTodas').onchange = pintar;
    pintar();
  }

  // ---------------- Vista: Tengo en casa ----------------
  function vDespensa() {
    var v = $('#v-despensa');
    var usados = {};
    R.forEach(function (r) { r.ing.forEach(function (i) { var inf = ING[i[0]]; if (!inf.d) usados[i[0]] = true; }); });
    var cats = {};
    Object.keys(usados).forEach(function (id) { var c = ING[id].c; (cats[c] = cats[c] || []).push(id); });
    var sel = est.despensa;
    if (!v.dataset.listo) {
      v.innerHTML = cabecera('Según lo que tienes', 'Tengo en casa', 'Marca los ingredientes disponibles y te mostramos qué puedes cocinar. Aceite, agua, azúcar, vinagre y especias se asumen siempre disponibles.') +
        '<div class="desp-layout"><div class="tarjeta desp-panel"><div class="fila entre"><b id="dCuenta"></b><button class="btn chico sec" type="button" id="dLimpiar">Limpiar</button></div>' +
        '<div class="busca-campo" style="margin-top:12px">' + ic('buscar') + '<input class="input" id="dQ" type="search" placeholder="Filtrar ingredientes" aria-label="Filtrar ingredientes"></div><div id="dCats"></div></div>' +
        '<div><div id="dRes"></div></div></div>';
      v.dataset.listo = '1';
      $('#dQ').addEventListener('input', pintarCats);
      $('#dLimpiar').addEventListener('click', function () { est.despensa = []; sel = est.despensa; guardar(); pintarCats(); pintarRes(); });
    }
    pintarCats(); pintarRes();

    function cuenta() { $('#dCuenta').textContent = sel.length + ' ingrediente' + (sel.length === 1 ? '' : 's') + ' marcado' + (sel.length === 1 ? '' : 's'); }
    function pintarCats() {
      var q = norm($('#dQ').value || '');
      cuenta();
      $('#dCats').innerHTML = ['carnes', 'verduras', 'frutas', 'lacteos', 'panaderia', 'almacen'].filter(function (c) { return cats[c]; }).map(function (c) {
        var items = cats[c].filter(function (id) { return !q || norm(ING[id].n).indexOf(q) >= 0; }).sort(function (a, b) { return ING[a].n.localeCompare(ING[b].n); });
        if (!items.length) return '';
        return '<div class="desp-cat"><h4>' + window.CATEGORIAS_COMPRA[c].nombre + '</h4><div class="chips">' +
          items.map(function (id) { return '<button class="chip" type="button" data-i="' + id + '" aria-pressed="' + (sel.indexOf(id) >= 0) + '">' + esc(ING[id].n.replace(/\s*\(.*\)/, '')) + '</button>'; }).join('') + '</div></div>';
      }).join('');
      $$('#dCats [data-i]').forEach(function (b) {
        b.onclick = function () {
          var i = sel.indexOf(b.dataset.i);
          if (i >= 0) sel.splice(i, 1); else sel.push(b.dataset.i);
          b.setAttribute('aria-pressed', i < 0); guardar(); cuenta(); pintarRes();
        };
      });
    }
    function pintarRes() {
      var res = $('#dRes');
      if (!sel.length) { res.innerHTML = '<div class="vacio tarjeta">' + ic('despensa') + '<p><b>Empieza marcando lo que tienes</b><br>Por ejemplo: pollo, arroz, cebolla, pimentón, limón.</p></div>'; return; }
      var orden = { verde: 0, amarillo: 1, rojo: 2 };
      var datos = R.map(function (r) {
        var req = [];
        r.ing.forEach(function (i) { if (!ING[i[0]].d && (i[3] || '').indexOf('o') < 0 && req.indexOf(i[0]) < 0) req.push(i[0]); });
        var falta = req.filter(function (id) { return sel.indexOf(id) < 0; });
        return { r: r, falta: falta, tiene: req.length - falta.length, nivel: evalR(r).nivel };
      }).filter(function (x) { return x.tiene > 0 && x.falta.length <= 3; })
        .sort(function (a, b) { return a.falta.length - b.falta.length || orden[a.nivel] - orden[b.nivel] || b.tiene - a.tiene; });
      var grupos = [[0, 'Puedes prepararlas ya'], [1, 'Te falta un ingrediente'], [2, 'Te faltan dos ingredientes'], [3, 'Te faltan tres ingredientes']];
      var html = '';
      grupos.forEach(function (g) {
        var items = datos.filter(function (x) { return x.falta.length === g[0]; });
        if (!items.length) return;
        html += '<h2 class="sec-tit">' + g[1] + ' <small>' + items.length + '</small></h2><div class="grilla" style="margin-bottom:30px">' +
          items.map(function (x) {
            var extra = x.falta.length ? '<div class="falta">Te falta: ' + x.falta.map(function (id) { return esc(ING[id].n.replace(/\s*\(.*\)/, '')); }).join(', ') + '</div>' : '<div class="tiene">Tienes todo lo necesario</div>';
            return tarjeta(x.r, extra);
          }).join('') + '</div>';
      });
      res.innerHTML = html || '<div class="vacio tarjeta">' + ic('buscar') + '<p>Con esos ingredientes aún no encontramos recetas cercanas.<br>Marca algunos más, por ejemplo arroz, cebolla o huevos.</p></div>';
      enlazarTarjetas(res);
    }
  }

  // ---------------- Líquidos ----------------
  function limiteLiq() {
    var p = est.perfil, e = etapa();
    if (p.liqLimite > 0) return { ml: p.liqLimite, origen: 'indicado' };
    if (e.id === 'hd') { var d = p.diuresis != null && p.diuresis >= 0 ? p.diuresis : null; return { ml: 500 + (d == null ? 500 : d), origen: d == null ? 'estimado' : 'calculado' }; }
    return { ml: 0, origen: 'ninguno' };
  }
  function regDia(k) { return est.liquidos[k] || []; }
  function totalDia(k) { return regDia(k).reduce(function (a, x) { return a + x.ml; }, 0); }
  function registrarLiq(ml, tipo, k, detalle) {
    var ahora = new Date(), f = fechaDeClave(k);
    f.setHours(ahora.getHours(), ahora.getMinutes(), 0, 0);
    (est.liquidos[k] = est.liquidos[k] || []).push({ t: f.getTime(), ml: Math.round(ml), tipo: tipo, d: detalle || '' });
    est.liquidos[k].sort(function (a, b) { return a.t - b.t; });
    guardar();
  }
  function vLiquidos() {
    var v = $('#v-liquidos'), e = etapa(), lim = limiteLiq(), k = liqFecha, hoy = hoyClave();
    var total = totalDia(k), regs = regDia(k);
    var fechaTxt = k === hoy ? 'Hoy' : (k === sumarDias(hoy, -1) ? 'Ayer' : fechaDeClave(k).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }));

    // Anillo
    var C = 2 * Math.PI * 90, pct = lim.ml ? total / lim.ml : 0;
    var color = !lim.ml ? 'var(--agua)' : pct > 1 ? 'var(--rojo)' : pct >= 0.85 ? '#c99a3c' : 'var(--agua)';
    var anillo = '<div class="anillo"><svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="90" fill="none" stroke="var(--linea-2)" stroke-width="14"/>' +
      '<circle cx="110" cy="110" r="90" fill="none" stroke="' + color + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - Math.min(1, lim.ml ? pct : (total ? 1 : 0)))).toFixed(1) + '"/></svg>' +
      '<div class="anillo-txt"><b>' + num(total) + '</b><small>' + (lim.ml ? 'de ' + num(lim.ml) + ' ml' : 'ml registrados') + '</small></div></div>';
    var estado;
    if (!lim.ml) estado = '<div class="liq-estado libre">Sin límite de líquidos configurado</div>';
    else if (pct > 1) estado = '<div class="liq-estado pasado">Superaste el límite por ' + num(total - lim.ml) + ' ml</div>';
    else if (pct >= 0.85) estado = '<div class="liq-estado casi">Quedan ' + num(lim.ml - total) + ' ml: ve con calma</div>';
    else estado = '<div class="liq-estado ok">Quedan ' + num(lim.ml - total) + ' ml para el día</div>';
    var limTxt = lim.ml ? 'Límite diario: <b>' + num(lim.ml) + ' ml</b>' + (lim.origen === 'estimado' ? ' (estimado: 500 ml + 500 ml de orina)' : lim.origen === 'calculado' ? ' (500 ml + ' + num(est.perfil.diuresis) + ' ml de orina)' : ' (indicado por tu equipo)') : (e.dialisis ? 'Tu equipo de diálisis te indicará un límite.' : 'En ' + esc(e.corto) + ' normalmente no se restringen los líquidos, salvo indicación médica.');

    // Gráfico de 7 días
    var dias = []; for (var i = 6; i >= 0; i--) dias.push(sumarDias(k, -i));
    var maxV = Math.max(lim.ml || 0, 500, Math.max.apply(null, dias.map(totalDia))) * 1.15;
    var Wg = 600, Hg = 200, base = 170, alto = 140, ancho = 54, paso = Wg / 7;
    var barras = dias.map(function (dk, i) {
      var t = totalDia(dk), h = t / maxV * alto, x = i * paso + (paso - ancho) / 2;
      var col = lim.ml && t > lim.ml ? 'var(--rojo)' : (dk === k ? 'var(--agua)' : '#9fbccc');
      var d = fechaDeClave(dk);
      return '<rect x="' + x + '" y="' + (base - h) + '" width="' + ancho + '" height="' + Math.max(h, 0) + '" rx="4" fill="' + col + '"/>' +
        (t ? '<text x="' + (x + ancho / 2) + '" y="' + (base - h - 6) + '" text-anchor="middle" font-size="12" fill="var(--suave)">' + num(t) + '</text>' : '') +
        '<text x="' + (x + ancho / 2) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="12" font-weight="' + (dk === k ? '700' : '400') + '" fill="var(--tinta)">' + DIAS_C[(d.getDay() + 6) % 7] + ' ' + d.getDate() + '</text>';
    }).join('');
    var linea = lim.ml ? '<line x1="0" x2="' + Wg + '" y1="' + (base - lim.ml / maxV * alto) + '" y2="' + (base - lim.ml / maxV * alto) + '" stroke="var(--rojo)" stroke-dasharray="5 5" stroke-width="1.5"/><text x="' + (Wg - 4) + '" y="' + (base - lim.ml / maxV * alto - 6) + '" text-anchor="end" font-size="11" fill="var(--rojo)">límite ' + num(lim.ml) + ' ml</text>' : '';
    var grafico = '<svg viewBox="0 0 ' + Wg + ' ' + Hg + '" role="img" aria-label="Líquidos de los últimos 7 días"><line x1="0" x2="' + Wg + '" y1="' + base + '" y2="' + base + '" stroke="var(--linea)"/>' + barras + linea + '</svg>';

    var html = cabecera('Registro diario', 'Líquidos', 'Anota todo lo que se bebe y lo que se derrite en la boca: agua, té, café, jugos, sopas, gelatina, helado y hielo.') +
      '<div class="liq-layout"><div><div class="tarjeta">' +
      '<div class="liq-dia"><button class="btn-ic" type="button" id="lAnt" aria-label="Día anterior">' + ic('izq') + '</button><b>' + esc(fechaTxt) + '</b><button class="btn-ic" type="button" id="lSig" aria-label="Día siguiente"' + (k >= hoy ? ' disabled' : '') + '>' + ic('der') + '</button></div>' +
      anillo + estado + '<p class="sub" style="font-size:.85rem;margin:12px 0 0;text-align:center">' + limTxt + ' · <a href="#perfil">Cambiar</a></p></div>' +
      '<div class="tarjeta" style="margin-top:16px"><h3 style="font-family:var(--serif);font-size:1.15rem">Para calmar la sed</h3><ul class="consejos-liq">' +
      '<li>Bebe en vasos pequeños y a sorbos.</li><li>Chupa hielo picado o un gajo de limón o fruta fría (el hielo también cuenta).</li><li>Reparte el total a lo largo del día; deja algo para las pastillas.</li><li>Lo que más da sed es la sal: evitarla es la mejor ayuda.</li><li>Masticar chicle sin azúcar o enjuagarse la boca con agua fría (sin tragar) ayuda.</li></ul></div></div>' +
      '<div><div class="tarjeta"><h3 style="font-family:var(--serif);font-size:1.2rem">Agregar</h3><div class="rapidos">' +
      LIQ_RAPIDOS.map(function (x, i) { return '<button class="rapido" type="button" data-r="' + i + '">' + ic(LIQ_TIPOS[x[0]].ic) + '<b>' + x[1] + '</b><small>' + x[2] + ' ml</small></button>'; }).join('') + '</div>' +
      '<form class="liq-otro" id="lForm"><select class="select" id="lTipo" aria-label="Tipo de líquido">' + Object.keys(LIQ_TIPOS).filter(function (t) { return t !== 'receta'; }).map(function (t) { return '<option value="' + t + '">' + LIQ_TIPOS[t].n + '</option>'; }).join('') + '</select>' +
      '<input class="input" id="lMl" type="number" min="5" max="2000" step="5" placeholder="ml" aria-label="Mililitros">' +
      '<button class="btn" type="submit">' + ic('mas') + 'Agregar</button></form></div>' +
      '<div class="tarjeta" style="margin-top:16px"><div class="fila entre"><h3 style="font-family:var(--serif);font-size:1.2rem;margin:0">Registro de ' + esc(fechaTxt.toLowerCase()) + '</h3><span class="sub">' + regs.length + ' ' + (regs.length === 1 ? 'registro' : 'registros') + '</span></div>' +
      (regs.length ? '<ul class="registro">' + regs.map(function (x, i) {
        var t = LIQ_TIPOS[x.tipo] || LIQ_TIPOS.otro, h = new Date(x.t);
        return '<li><span class="hora">' + ('0' + h.getHours()).slice(-2) + ':' + ('0' + h.getMinutes()).slice(-2) + '</span><span style="display:flex;gap:8px;align-items:center">' + ic(t.ic) + esc(x.d || t.n) + '</span><span class="ml">' + num(x.ml) + ' ml</span><button type="button" data-borrar="' + i + '" aria-label="Borrar registro">' + ic('basura') + '</button></li>';
      }).join('') + '</ul>' : '<p class="sub" style="margin:14px 0 0">Todavía no hay registros este día.</p>') + '</div>' +
      '<div class="tarjeta semanal" style="margin-top:16px"><h3 style="font-family:var(--serif);font-size:1.2rem">Últimos 7 días</h3>' + grafico + '</div></div></div>';
    v.innerHTML = html;

    $('#lAnt').onclick = function () { liqFecha = sumarDias(liqFecha, -1); vLiquidos(); };
    $('#lSig').onclick = function () { if (liqFecha < hoy) { liqFecha = sumarDias(liqFecha, 1); vLiquidos(); } };
    $$('[data-r]', v).forEach(function (b) { b.onclick = function () { var x = LIQ_RAPIDOS[+b.dataset.r]; registrarLiq(x[2], x[0], k, x[1]); vLiquidos(); toast(x[2] + ' ml registrados'); }; });
    $('#lForm').onsubmit = function (ev) {
      ev.preventDefault();
      var ml = parseFloat($('#lMl').value);
      if (!(ml > 0 && ml <= 2000)) { toast('Ingresa una cantidad entre 1 y 2.000 ml'); return; }
      registrarLiq(ml, $('#lTipo').value, k); vLiquidos(); toast(num(ml) + ' ml registrados');
    };
    $$('[data-borrar]', v).forEach(function (b) { b.onclick = function () { regDia(k).splice(+b.dataset.borrar, 1); guardar(); vLiquidos(); toast('Registro borrado'); }; });
  }

  // ---------------- Vista: Compras ----------------
  function vCompras() {
    var v = $('#v-compras');
    var acum = {}, recetasUsadas = {};
    for (var d = 0; d < 7; d++) ORDEN_COMIDAS.forEach(function (c) {
      celda(d, c).forEach(function (id) {
        var r = POR_ID[id]; if (!r) return;
        recetasUsadas[id] = (recetasUsadas[id] || 0) + 1;
        N.ingredientesAjustados(r, est.perfil, 1).forEach(function (i) {
          if (i.id === 'agua' || i.flags.indexOf('o') >= 0) return;
          acum[i.id] = (acum[i.id] || 0) + i.g * est.personas;
        });
      });
    });
    var ids = Object.keys(acum);
    var html = cabecera('A partir de tu menú', 'Lista de compras', 'Se calcula automáticamente con las recetas del menú semanal.',
      '<label class="fila" style="font-size:.9rem"><b>Porciones por comida</b> <select class="select" id="cPers">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<option' + (n === est.personas ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
      '<button class="btn sec" type="button" id="cDes">Desmarcar todo</button><button class="btn" type="button" id="cImp">' + ic('imprimir') + 'Imprimir</button>');
    if (!ids.length) {
      html += '<div class="vacio tarjeta">' + ic('compras') + '<p><b>Tu lista está vacía.</b><br>Primero arma tu menú semanal y la lista se genera sola.</p><a class="btn" href="#menu">Ir al menú semanal</a></div>';
      v.innerHTML = html; return;
    }
    if (est.personas > 1) html += '<p class="nota">' + ic('info') + 'Si cocinas para personas que no tienen ERC, pueden comer las mismas recetas (quizás agregando sal en su plato). Las cantidades de proteína están calculadas para la etapa de la persona con ERC.</p>';
    function cantidad(id, g) {
      var unidades = { huevo: [50, 'huevo', 'huevos'], clara: [33, 'clara', 'claras (o huevos)'], limon: [30, 'limón', 'limones'], ajo: [4, 'diente', 'dientes'] };
      if (unidades[id]) { var u = Math.max(1, Math.ceil(g / unidades[id][0])); return u + ' ' + (u === 1 ? unidades[id][1] : unidades[id][2]); }
      var liquido = ING[id].f === 'liquido' && ING[id].c === 'lacteos';
      if (g >= 1000) return num(g / 1000, 1) + (liquido ? ' L' : ' kg');
      if (g < 10) return 'poca cantidad';
      return '≈ ' + num(Math.ceil(g / 10) * 10) + (liquido ? ' ml' : ' g');
    }
    var porCat = {};
    ids.forEach(function (id) { var c = ING[id].d ? 'despensa' : ING[id].c; (porCat[c] = porCat[c] || []).push(id); });
    var icCat = { verduras: 'hoja', frutas: 'hoja', carnes: 'cubiertos', lacteos: 'vaso', panaderia: 'despensa', almacen: 'compras', especias: 'hoja', despensa: 'casa' };
    html += '<div class="compras-grid">';
    ['verduras', 'frutas', 'carnes', 'lacteos', 'panaderia', 'almacen', 'especias', 'despensa'].forEach(function (c) {
      if (!porCat[c]) return;
      var nombre = c === 'despensa' ? 'Revisa tu despensa' : window.CATEGORIAS_COMPRA[c].nombre;
      html += '<div class="tarjeta"><h3>' + ic(icCat[c]) + nombre + '</h3><ul class="lista-c">' +
        porCat[c].sort(function (a, b) { return ING[a].n.localeCompare(ING[b].n); }).map(function (id) {
          var ok = !!est.compras[id];
          return '<li class="' + (ok ? 'hecho' : '') + '"><input type="checkbox" id="c_' + id + '" data-c="' + id + '"' + (ok ? ' checked' : '') + '><label for="c_' + id + '"><span>' + esc(ING[id].n) + '</span><b>' + (ING[id].c === 'especias' || c === 'despensa' ? '' : cantidad(id, acum[id])) + '</b></label></li>';
        }).join('') + '</ul></div>';
    });
    html += '</div><h3 style="margin-top:28px;font-family:var(--serif);font-size:1.2rem">Recetas de la semana</h3><p class="sub">' + Object.keys(recetasUsadas).map(function (id) { return esc(POR_ID[id].nombre) + (recetasUsadas[id] > 1 ? ' (×' + recetasUsadas[id] + ')' : ''); }).join(' · ') + '</p>' +
      '<p class="sub" style="font-size:.84rem">Cantidades aproximadas (peso de alimentos crudos). Compra carnes frescas sin marinar y verifica que los productos no digan "fosfato" ni tengan sal añadida.</p>';
    v.innerHTML = html;
    $('#cPers').onchange = function () { est.personas = +this.value; guardar(); vCompras(); };
    $('#cDes').onclick = function () { est.compras = {}; guardar(); vCompras(); };
    $('#cImp').onclick = function () { window.print(); };
    $$('[data-c]', v).forEach(function (cb) { cb.onchange = function () { if (cb.checked) est.compras[cb.dataset.c] = true; else delete est.compras[cb.dataset.c]; guardar(); cb.closest('li').classList.toggle('hecho', cb.checked); }; });
  }

  // ---------------- Vista: Guía ----------------
  function vGuia() {
    var v = $('#v-guia'), G = window.GUIA, e = etapa(), m = N.metasDiarias(est.perfil);
    var html = cabecera('Lo esencial', 'Guía de cocina renal', 'Para comer rico y cuidar el riñón, basado en guías clínicas actuales.') +
      '<div class="tarjeta etapa-box guia-sec"><div class="ceja">Tu etapa</div><h2>' + esc(e.nombre) + '</h2><p>' + esc(e.resumen) + '</p>' +
      '<div class="metas">' + metasHtml(m, e) + '</div>' + (e.liquidos ? '<p style="margin-top:12px"><b>Líquidos:</b> ' + esc(e.liquidos) + '</p>' : '') +
      '<p class="sub" style="font-size:.84rem;margin-top:10px">Potasio y fósforo son valores de referencia habituales: la guía KDOQI 2020 indica ajustarlos según tus exámenes. Puedes cambiarlos en <a href="#perfil">Perfil</a>.</p></div>';
    html += '<div class="guia-sec"><h2>Mucho cuidado con esto</h2>' + G.alertas.map(function (a) { return '<div class="alerta"><b>' + esc(a.t) + ':</b> ' + esc(a.d) + '</div>'; }).join('') + '</div>';
    var S = G.semaforoPara(est.perfil), p = est.perfil;
    var perfilTxt = [e.corto].concat(p.potasioAlto ? ['potasio alto'] : [], p.diabetes ? ['diabetes'] : [], S.ctx.mK != null ? ['meta de potasio ' + num(S.ctx.mK) + ' mg'] : [], S.ctx.mP != null ? ['meta de fósforo ' + num(S.ctx.mP) + ' mg'] : []).join(' · ');
    function colSema(cls, punto, titulo, items) {
      return '<div class="sema-col ' + cls + '"><h4><span class="punto ' + punto + '"></span>' + titulo + '</h4><ul>' + items.map(function (x) {
        return '<li' + (x.motivos.length ? ' class="ajustado"' : '') + '>' + esc(x.t) +
          (x.motivos.length ? ' <span class="sema-tag">' + esc(x.motivos.join(' · ')) + '</span>' : '') +
          (x.notas.length ? '<small>' + esc(x.notas.join(' ')) + '</small>' : '') + '</li>';
      }).join('') + '</ul></div>';
    }
    html += '<div class="guia-sec"><h2>Semáforo de alimentos</h2><p class="sub">Ajustado a tu perfil: <b>' + esc(perfilTxt) + '</b> (<a href="#perfil">cambiar</a>). ' +
      (S.motivos.length ? 'Los alimentos con etiqueta cambiaron de columna o tienen un aviso por tu perfil.' : 'Para tu perfil se usa la lista general.') +
      ' Toca cada grupo para verlo. Tus exámenes y tu equipo de salud tienen la última palabra.</p><div class="sema-grid">' +
      S.grupos.map(function (g, i) {
        var n = g.si.concat(g.moderar, g.evitar).filter(function (x) { return x.motivos.length; }).length;
        return '<details class="sema-g"' + (i === 0 ? ' open' : '') + '><summary><span>' + esc(g.grupo) + (n ? ' <span class="sema-n">' + n + ' ' + (n === 1 ? 'ajuste' : 'ajustes') + '</span>' : '') + '</span></summary><div class="sema-cols">' +
          colSema('si', 'verde', 'Preferir', g.si) + colSema('mod', 'amarillo', 'Con moderación', g.moderar) + colSema('no', 'rojo', 'Evitar', g.evitar) + '</div></details>';
      }).join('') + '</div></div>';
    html += '<div class="guia-sec"><h2>Técnicas y trucos</h2><div class="tec-grid">' + G.tecnicas.map(function (t) {
      return '<div class="tarjeta tec"><h3>' + esc(t.titulo) + '</h3>' +
        (t.pasos ? '<ol>' + t.pasos.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' : '') +
        (t.mezclas ? '<ul>' + t.mezclas.map(function (x) { return '<li><b>' + esc(x.n) + ':</b> ' + esc(x.i) + '</li>'; }).join('') + '</ul><p class="sub" style="font-size:.84rem;margin-top:8px">Usa ajo y cebolla en polvo, nunca "sal de ajo" ni "sal de cebolla".</p>' : '') +
        (t.nota ? '<p class="nota" style="margin-top:12px">' + esc(t.nota) + '</p>' : '') + '</div>';
    }).join('') + '</div></div>';
    html += '<div class="guia-sec tarjeta"><h2>Fuentes consultadas</h2><ul class="fuentes">' + G.fuentes.map(function (f) { return '<li><a href="' + f.u + '" target="_blank" rel="noopener">' + esc(f.n) + '</a></li>'; }).join('') + '</ul>' +
      '<p class="sub" style="font-size:.88rem">Esta guía resume recomendaciones generales. Cada persona es distinta: tu nefrólogo/a y nutricionista renal definen tu dieta según tus exámenes, medicamentos (por ejemplo, quelantes de fósforo) y estado nutricional.</p></div>';
    v.innerHTML = html;
  }
  function metasHtml(m, e) {
    return [['Energía', num(m.kcal) + ' kcal', '25–35 kcal/kg'], ['Proteína', num(m.pr) + ' g', num(m.protKg, 2) + ' g/kg' + (e.dialisis ? ' (mínimo)' : ' (máximo)')], ['Sodio', '< ' + num(m.na) + ' mg', '≈ 1 cdta de sal en total'], ['Potasio', num(m.k) + ' mg', 'referencia'], ['Fósforo', num(m.p) + ' mg', 'referencia']]
      .map(function (x) { return '<div class="meta"><small>' + x[0] + '</small><b>' + x[1] + '</b><small>' + x[2] + '</small></div>'; }).join('');
  }

  // ---------------- Vista: Perfil ----------------
  function vPerfil() {
    var v = $('#v-perfil'), p = est.perfil, m = N.metasDiarias(p), e = etapa(), lim = limiteLiq();
    var html = cabecera('Tus datos', 'Perfil', 'Con estos datos la app calcula tus metas diarias, ajusta las porciones de proteína y marca qué platos son aptos para ti. Se guardan solo en este dispositivo.') +
      '<div class="dos-col"><div class="tarjeta">' +
      '<div class="form-g"><label for="pNom">Nombre (opcional)</label><input class="input" id="pNom" value="' + esc(p.nombre) + '" placeholder="Ej: Mamá" maxlength="30"></div>' +
      '<div class="form-g"><label>Etapa de la enfermedad renal</label><div class="etapas-opc">' +
      Object.keys(N.ETAPAS).map(function (k) { var x = N.ETAPAS[k]; return '<button class="etapa-opc" type="button" data-e="' + k + '" aria-pressed="' + (p.etapa === k) + '"><b>' + esc(x.corto) + '</b><small>' + esc(x.nombre) + '</small></button>'; }).join('') + '</div></div>' +
      '<div class="form-g"><label for="pPeso">Peso (kg) <small class="sub" style="font-weight:400">— idealmente el "peso seco" o el que indique tu equipo</small></label><input class="input" id="pPeso" type="number" min="30" max="200" step="0.5" value="' + p.peso + '" style="max-width:180px"></div>' +
      '<div class="form-g"><label class="check"><input type="checkbox" id="pDiab"' + (p.diabetes ? ' checked' : '') + '><span><b>Tengo diabetes</b><br><small class="sub">Ajusta la proteína a 0,6–0,8 g/kg (usamos 0,7) en etapas 3–5 y avisa cuando una receta lleva azúcar.</small></span></label></div>' +
      '<div class="form-g"><label class="check"><input type="checkbox" id="pK"' + (p.potasioAlto ? ' checked' : '') + '><span><b>Mi potasio en sangre suele estar alto</b><br><small class="sub">Baja la meta de potasio a 2.000 mg/día.</small></span></label></div>' +
      '<div class="form-g"><label class="check"><input type="checkbox" id="pPers"' + (p.personalizado ? ' checked' : '') + '><span><b>Mi nutricionista me dio otras metas</b><br><small class="sub">Escribe las cifras exactas que te indicaron.</small></span></label></div>' +
      '<div class="metas-edit" id="pMetas"' + (p.personalizado ? '' : ' hidden') + '>' +
      [['kcal', 'Energía (kcal)'], ['pr', 'Proteína (g)'], ['na', 'Sodio (mg)'], ['k', 'Potasio (mg)'], ['p', 'Fósforo (mg)']].map(function (x) {
        var val = p.metas && p.metas[x[0]] ? p.metas[x[0]] : '';
        return '<div class="form-g"><label for="m_' + x[0] + '">' + x[1] + '</label><input class="input" type="number" min="0" id="m_' + x[0] + '" data-m="' + x[0] + '" value="' + val + '" placeholder="' + m[x[0]] + '"></div>';
      }).join('') + '</div>' +
      '<div class="seccion-form"><h3>' + ic('gota') + 'Líquidos</h3>' +
      '<div class="form-g"><label for="pLiq">Límite diario de líquidos (ml)</label><input class="input" id="pLiq" type="number" min="0" max="5000" step="50" value="' + (p.liqLimite || '') + '" placeholder="' + (lim.ml || 'Sin límite') + '" style="max-width:200px">' +
      '<small class="sub">Déjalo vacío si no tienes restricción. ' + (e.id === 'hd' ? 'En hemodiálisis suele ser 500 ml + lo que orinas en 24 horas.' : '') + '</small></div>' +
      (e.id === 'hd' ? '<div class="form-g"><label for="pDiu">¿Cuánto orinas en 24 horas? (ml, aproximado)</label><input class="input" id="pDiu" type="number" min="0" max="4000" step="50" value="' + (p.diuresis != null ? p.diuresis : '') + '" placeholder="Ej: 500" style="max-width:200px"><small class="sub">Si no escribes un límite arriba, usamos 500 ml + esta cifra.</small></div>' : '') +
      '</div></div>' +
      '<div><div class="tarjeta etapa-box"><div class="ceja">Metas diarias</div><h3 style="font-family:var(--serif);font-size:1.3rem">' + esc(e.corto) + '</h3><p class="sub" style="font-size:.92rem">' + esc(e.resumen) + '</p><div class="metas">' + metasHtml(m, e) + '</div>' +
      '<p style="margin-top:12px;font-size:.92rem"><b>Líquidos:</b> ' + (lim.ml ? num(lim.ml) + ' ml al día' + (lim.origen === 'estimado' ? ' (estimado)' : '') : 'sin límite configurado') + '</p></div>' +
      '<div class="tarjeta" style="margin-top:16px"><h3 style="font-family:var(--serif);font-size:1.15rem">Tus datos guardados</h3><p class="sub" style="font-size:.9rem">Favoritas: ' + est.favs.length + ' · Comidas planificadas: ' + contarPlan() + ' · Días con registro de líquidos: ' + Object.keys(est.liquidos).filter(function (k) { return est.liquidos[k].length; }).length + '</p><button class="btn peligro" type="button" id="pBorrar">Borrar todos mis datos</button></div></div></div>';
    v.innerHTML = html;
    function cambiar() { guardar(); chip(); var foco = document.activeElement && document.activeElement.id; vPerfil(); if (foco && $('#' + foco)) $('#' + foco).focus(); $('#v-recetas').dataset.listo = ''; }
    $('#pNom').onchange = function () { p.nombre = this.value.trim(); cambiar(); };
    $$('[data-e]', v).forEach(function (b) { b.onclick = function () { p.etapa = b.dataset.e; cambiar(); toast('Etapa cambiada a ' + N.ETAPAS[p.etapa].corto); }; });
    $('#pPeso').onchange = function () { var x = parseFloat(this.value); if (x >= 30 && x <= 200) { p.peso = x; cambiar(); } else toast('Ingresa un peso entre 30 y 200 kg'); };
    $('#pDiab').onchange = function () { p.diabetes = this.checked; cambiar(); };
    $('#pK').onchange = function () { p.potasioAlto = this.checked; cambiar(); };
    $('#pPers').onchange = function () { p.personalizado = this.checked; p.metas = p.metas || {}; cambiar(); };
    $$('[data-m]', v).forEach(function (i) { i.onchange = function () { p.metas = p.metas || {}; p.metas[i.dataset.m] = parseFloat(i.value) || 0; cambiar(); }; });
    $('#pLiq').onchange = function () { var x = parseFloat(this.value); p.liqLimite = x > 0 ? Math.min(5000, x) : 0; cambiar(); };
    if ($('#pDiu')) $('#pDiu').onchange = function () { var x = parseFloat(this.value); p.diuresis = x >= 0 ? Math.min(4000, x) : null; cambiar(); };
    $('#pBorrar').onclick = function () { if (confirm('¿Borrar perfil, favoritas, menú, lista de compras y registro de líquidos de este dispositivo? No se puede deshacer.')) { localStorage.removeItem(CLAVE); location.hash = '#recetas'; location.reload(); } };
  }
  function contarPlan() { var n = 0; for (var d in est.plan) for (var c in est.plan[d]) n += est.plan[d][c].length; return n; }

  // ---------------- Bienvenida ----------------
  function bienvenida() {
    var p = est.perfil;
    var html = '<div class="modal-in" style="padding:34px"><img class="bienv-logo" src="img/logo.webp" alt="" width="160" height="160"><div class="ceja">Bienvenida</div><h2 id="modalTitulo">Sabor que Cuida</h2>' +
      '<p>Aquí encontrarás <b>' + R.length + ' recetas</b> sin sal agregada, pensadas para personas con enfermedad renal crónica: con técnicas para bajar el potasio, porciones de proteína ajustadas a cada etapa, información nutricional, menú semanal y registro de líquidos.</p>' +
      '<div class="form-g" style="margin-top:18px"><label>¿En qué etapa está la persona que comerá?</label><div class="chips" id="bE">' +
      Object.keys(N.ETAPAS).map(function (k) { return '<button class="chip" type="button" data-e="' + k + '" aria-pressed="' + (p.etapa === k) + '">' + esc(N.ETAPAS[k].corto) + '</button>'; }).join('') + '</div></div>' +
      '<div class="form-g"><label for="bPeso">Peso aproximado (kg)</label><input class="input" id="bPeso" type="number" min="30" max="200" value="' + p.peso + '" style="max-width:160px"></div>' +
      '<label class="check" style="margin-bottom:16px"><input type="checkbox" id="bDiab"' + (p.diabetes ? ' checked' : '') + '> <span><b>Tiene diabetes</b></span></label>' +
      '<div class="nota">' + ic('info') + '<b>Importante:</b> esta app es una ayuda para cocinar y planificar. No reemplaza al nefrólogo/a ni a la nutricionista. Los valores son estimaciones; si tus exámenes indican otras metas, puedes ingresarlas en Perfil.</div>' +
      '<button class="btn grande" type="button" id="bOk" style="margin-top:8px">Comenzar</button></div>';
    abrirModal(html, true);
    $('.modal-x').hidden = true;
    $$('#bE .chip').forEach(function (b) { b.onclick = function () { p.etapa = b.dataset.e; $$('#bE .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }; });
    $('#bOk').onclick = function () {
      var x = parseFloat($('#bPeso').value); if (x >= 30 && x <= 200) p.peso = x;
      p.diabetes = $('#bDiab').checked;
      est.bienvenida = true; guardar();
      $('.modal-x').hidden = false;
      cerrarModal(); $('#v-recetas').dataset.listo = ''; rerender();
    };
  }

  // ---------------- Inicio ----------------
  window.CocinaRenalToast = toast;
  iconosEstaticos();
  $('#perfilChip').addEventListener('click', function () { location.hash = '#perfil'; });
  window.addEventListener('hashchange', function () {
    if (!$('#modal').hidden && est.bienvenida) { $('#modal').hidden = true; document.body.classList.remove('sin-scroll'); }
    if (location.hash === '#liquidos') liqFecha = hoyClave();
    ruta(); window.scrollTo(0, 0);
  });
  ruta();
  if (!est.bienvenida) bienvenida();
})();
