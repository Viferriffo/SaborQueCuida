/*
 * Modo cocina: pantalla completa, letra grande, un paso a la vez y temporizadores
 * detectados automáticamente en el texto de cada paso ("cocina 15 minutos").
 */
(function () {
  'use strict';
  var timers = [];      // { id, nombre, total, fin, pausa(ms restantes|null), sonando }
  var tick = null, wakeLock = null, audioCtx = null;
  var est = null;       // { receta, ings, paso }  paso -1 = ingredientes

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(v, d) { return Number(v).toLocaleString('es-CL', { maximumFractionDigits: d || 0 }); }

  /* Busca tiempos en el texto: "15 minutos", "5–7 minutos", "30 segundos", "1 hora", "2 horas" */
  function detectarTiempos(texto) {
    var re = /(\d+(?:[.,]\d+)?)(?:\s*(?:[–-]|a)\s*(\d+(?:[.,]\d+)?))?\s*(segundos?|minutos?|min\b|horas?)/gi, m, out = [];
    while ((m = re.exec(texto))) {
      var a = parseFloat(m[1].replace(',', '.')), b = m[2] ? parseFloat(m[2].replace(',', '.')) : null;
      var u = m[3].toLowerCase(), mult = u.indexOf('seg') === 0 ? 1 : u.indexOf('hora') === 0 ? 3600 : 60;
      out.push({ seg: Math.round(a * mult), max: b ? Math.round(b * mult) : null, txt: m[0] });
    }
    return out;
  }
  function fmt(seg) {
    seg = Math.max(0, Math.ceil(seg));
    var h = Math.floor(seg / 3600), m = Math.floor(seg % 3600 / 60), s = seg % 60;
    return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtLargo(seg) {
    if (seg >= 3600) return num(seg / 3600, 1) + ' h';
    if (seg >= 60) return num(seg / 60, 1) + ' min';
    return seg + ' s';
  }

  // ---------- Sonido y pantalla ----------
  function pitar() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.35, 0.7].forEach(function (t) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, audioCtx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.4, audioCtx.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + t + 0.28);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(audioCtx.currentTime + t); o.stop(audioCtx.currentTime + t + 0.3);
      });
    } catch (e) { }
    if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
  }
  function mantenerPantalla() {
    if ('wakeLock' in navigator) navigator.wakeLock.request('screen').then(function (w) { wakeLock = w; }).catch(function () { });
  }
  document.addEventListener('visibilitychange', function () { if (est && document.visibilityState === 'visible') mantenerPantalla(); });

  // ---------- Temporizadores ----------
  function restante(t) { return t.pausa != null ? t.pausa / 1000 : (t.fin - Date.now()) / 1000; }
  function crearTimer(nombre, seg) {
    if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } // desbloquea audio con el clic
    timers.push({ id: Date.now() + Math.random(), nombre: nombre, total: seg, fin: Date.now() + seg * 1000, pausa: null, sonando: false });
    asegurarTick(); pintarTimers();
  }
  function asegurarTick() {
    if (tick) return;
    tick = setInterval(function () {
      var hay = false;
      timers.forEach(function (t) {
        if (t.pausa == null && !t.sonando && restante(t) <= 0) { t.sonando = true; t._ult = Date.now(); t._n = 1; pitar(); avisar(t); }
        // Repite el aviso cada 4 s durante ~1 minuto o hasta que se toque "Listo"
        else if (t.sonando && t._n < 15 && Date.now() - t._ult > 4000) { t._ult = Date.now(); t._n++; pitar(); }
        hay = true;
      });
      if (!hay) { clearInterval(tick); tick = null; }
      pintarTimers();
    }, 500);
  }
  function avisar(t) {
    try { if ('Notification' in window && Notification.permission === 'granted') new Notification('¡Tiempo!', { body: t.nombre }); } catch (e) { }
  }
  function pintarTimers() {
    var cont = document.getElementById('mcTimers');
    if (!cont) return;
    cont.innerHTML = timers.map(function (t) {
      var r = restante(t), pct = Math.max(0, Math.min(1, 1 - r / t.total));
      return '<div class="mc-timer' + (t.sonando ? ' sonando' : '') + '">' +
        '<div class="mc-anillo" style="--p:' + (pct * 360).toFixed(0) + 'deg"><span>' + (t.sonando ? window.ic('alarma') : fmt(r)) + '</span></div>' +
        '<div class="mc-tinfo"><b>' + (t.sonando ? '¡Tiempo!' : (t.pausa != null ? 'En pausa' : 'Corriendo')) + '</b><small>' + esc(t.nombre) + '</small></div>' +
        '<div class="mc-tbtns">' +
        (t.sonando ? '<button type="button" data-t="ok" data-id="' + t.id + '" class="mc-bt ok">' + window.ic('check') + 'Listo</button><button type="button" data-t="mas" data-id="' + t.id + '" class="mc-bt">+1 min</button>' :
          '<button type="button" data-t="pausa" data-id="' + t.id + '" class="mc-bt" aria-label="' + (t.pausa != null ? 'Continuar' : 'Pausar') + '">' + window.ic(t.pausa != null ? 'play' : 'pausa') + '</button>' +
          '<button type="button" data-t="mas" data-id="' + t.id + '" class="mc-bt">+1 min</button>' +
          '<button type="button" data-t="ok" data-id="' + t.id + '" class="mc-bt" aria-label="Quitar temporizador">' + window.ic('x') + '</button>') +
        '</div></div>';
    }).join('');
  }
  function accionTimer(tipo, id) {
    var t = timers.filter(function (x) { return String(x.id) === String(id); })[0];
    if (!t) return;
    if (tipo === 'ok') timers.splice(timers.indexOf(t), 1);
    else if (tipo === 'pausa') {
      if (t.pausa != null) { t.fin = Date.now() + t.pausa; t.pausa = null; } else t.pausa = Math.max(0, t.fin - Date.now());
    } else if (tipo === 'mas') {
      if (t.sonando) { t.sonando = false; t.fin = Date.now() + 60000; t.total = 60; }
      else if (t.pausa != null) { t.pausa += 60000; t.total += 60; }
      else { t.fin += 60000; t.total += 60; }
    }
    asegurarTick(); pintarTimers();
  }

  // ---------- Pantalla ----------
  function pantalla() {
    var r = est.receta, total = r.pasos.length, p = est.paso;
    var cuerpo;
    if (p < 0) {
      cuerpo = '<div class="mc-hoja"><div class="mc-etq">Antes de empezar · ' + est.porciones + (est.porciones === 1 ? ' porción' : ' porciones') + '</div><h2 class="mc-titulo">Prepara tus ingredientes</h2>' +
        '<p class="mc-ayuda">Toca cada ingrediente cuando lo tengas listo en la mesada.</p><ul class="mc-ings">' +
        est.ings.map(function (i, k) {
          var cant = (i.id === 'agua' || i.id === 'te' || (i.info.c === 'lacteos' && i.info.f === 'liquido')) ? num(Math.round(i.g / 5) * 5) + ' ml' : (i.g < 10 ? num(i.g, 1) : num(Math.round(i.g))) + ' g';
          return '<li><button type="button" class="mc-ing' + (est.listos[k] ? ' listo' : '') + '" data-ing="' + k + '"><span class="mc-check">' + window.ic('check') + '</span><span><b>' + cant + '</b> ' + esc(i.info.n) +
            (i.flags.indexOf('o') >= 0 ? ' <em>(opcional)</em>' : '') + (i.flags.indexOf('l') >= 0 ? ' <em class="mc-lix">' + window.ic('gota') + 'desmineralizar</em>' : '') +
            '<small>' + esc(i.ajustado ? 'cantidad ajustada a tu etapa' : (est.porciones === r.porciones ? i.medida : '')) + '</small></span></button></li>';
        }).join('') + '</ul></div>';
    } else {
      var txt = r.pasos[p], lx = /^(desmineraliz|doble cocci)/i.test(txt);
      var tiempos = detectarTiempos(txt);
      var puntos = '';
      for (var d = 0; d < total; d++) puntos += '<i class="' + (d < p ? 'hecho' : d === p ? 'actual' : '') + '"></i>';
      cuerpo = '<div class="mc-hoja"><div class="mc-cabpaso"><div class="mc-num"><b>' + (p + 1) + '</b><span>de ' + total + '</span></div><div class="mc-puntos" aria-hidden="true">' + puntos + '</div></div>' +
        (lx ? '<div class="mc-lixban">' + window.ic('gota') + 'Paso para bajar el potasio — no te lo saltes</div>' : '') +
        '<p class="mc-paso">' + esc(txt) + '</p>' +
        (tiempos.length ? '<div class="mc-tiempos">' + tiempos.map(function (t, k) {
          return '<button type="button" class="mc-iniciar" data-seg="' + t.seg + '" data-k="' + k + '">' + window.ic('alarma') + '<span>Temporizador de ' + fmtLargo(t.seg) + (t.max ? '<small>Revisa; puede tardar hasta ' + fmtLargo(t.max) + '</small>' : '') + '</span></button>';
        }).join('') + '</div>' : '') +
        '<button type="button" class="mc-manual" id="mcManual">' + window.ic('mas') + 'Otro temporizador</button>' +
        (p < total - 1 ? '<div class="mc-despues"><small>Después</small>' + esc(r.pasos[p + 1]) + '</div>' : '<div class="mc-despues"><small>Último paso</small>¡Ya casi está listo!</div>') + '</div>';
    }
    var prog = ((p + 1) / (total + 1)) * 100;
    var ultimo = p === total - 1;
    document.getElementById('mcCuerpo').innerHTML = cuerpo;
    document.getElementById('mcBarra').style.width = prog + '%';
    document.getElementById('mcPrev').disabled = p < 0;
    var sig = document.getElementById('mcSig');
    sig.innerHTML = p < 0 ? 'Empezar' + window.ic('der') : (ultimo ? window.ic('check') + 'Terminé' : 'Siguiente' + window.ic('der'));
    sig.classList.toggle('fin', ultimo);
    document.getElementById('mcCuerpo').scrollTop = 0;
  }

  function abrir(receta, ings, porciones) {
    if (document.getElementById('modoCocina')) return; // ya está abierto
    est ={ receta: receta, ings: ings, porciones: porciones, paso: -1, listos: {} };
    var cap = document.createElement('div');
    cap.id = 'modoCocina'; cap.className = 'mc'; cap.setAttribute('role', 'dialog'); cap.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-label', 'Modo cocina: ' + receta.nombre);
    cap.innerHTML =
      '<header class="mc-top"><div class="mc-nombre">' + window.ic('chef') + '<span>' + esc(receta.nombre) + '</span></div>' +
      '<div class="mc-acc"><button type="button" class="mc-letra" id="mcMenos" aria-label="Letra más pequeña">A−</button><button type="button" class="mc-letra" id="mcMas" aria-label="Letra más grande">A+</button>' +
      '<button type="button" class="mc-salir" id="mcSalir">' + window.ic('x') + 'Salir</button></div></header>' +
      '<div class="mc-prog"><i id="mcBarra"></i></div>' +
      '<div class="mc-cuerpo" id="mcCuerpo" aria-live="polite"></div>' +
      '<div class="mc-timers" id="mcTimers"></div>' +
      '<footer class="mc-pie"><button type="button" class="mc-nav" id="mcPrev">' + window.ic('izq') + 'Anterior</button><button type="button" class="mc-nav sig" id="mcSig"></button></footer>';
    document.body.appendChild(cap);
    document.body.classList.add('sin-scroll');
    var tam = parseFloat(localStorage.getItem('cocinaRenal.letra')) || 1;
    cap.style.setProperty('--mc-esc', tam);

    cap.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'mcSalir') return cerrar();
      if (b.id === 'mcPrev') { if (est.paso > -1) { est.paso--; pantalla(); } return; }
      if (b.id === 'mcSig') {
        if (est.paso < receta.pasos.length - 1) { est.paso++; pantalla(); }
        else { cerrar(); if (window.CocinaRenalToast) window.CocinaRenalToast('¡Buen provecho!'); }
        return;
      }
      if (b.id === 'mcMas' || b.id === 'mcMenos') {
        tam = Math.max(0.8, Math.min(1.6, tam + (b.id === 'mcMas' ? 0.1 : -0.1)));
        cap.style.setProperty('--mc-esc', tam); localStorage.setItem('cocinaRenal.letra', tam); return;
      }
      if (b.dataset.ing != null) { est.listos[b.dataset.ing] = !est.listos[b.dataset.ing]; pantalla(); return; }
      if (b.dataset.seg) {
        crearTimer('Paso ' + (est.paso + 1) + ': ' + receta.pasos[est.paso].slice(0, 60) + (receta.pasos[est.paso].length > 60 ? '…' : ''), +b.dataset.seg);
        if ('Notification' in window && Notification.permission === 'default') { try { Notification.requestPermission(); } catch (e2) { } }
        return;
      }
      if (b.id === 'mcManual') {
        var v = prompt('¿Cuántos minutos?', '10');
        var min = parseFloat(String(v || '').replace(',', '.'));
        if (min > 0 && min <= 24 * 60) crearTimer('Paso ' + (est.paso + 1) + ' (manual)', Math.round(min * 60));
        return;
      }
      if (b.dataset.t) accionTimer(b.dataset.t, b.dataset.id);
    });
    cap.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight') { document.getElementById('mcSig').click(); }
      else if (e.key === 'ArrowLeft') { document.getElementById('mcPrev').click(); }
      else if (e.key === 'Escape') cerrar();
    });
    pantalla(); pintarTimers(); mantenerPantalla();
    document.getElementById('mcSig').focus();
  }

  function cerrar() {
    var activos = timers.filter(function (t) { return !t.sonando; }).length;
    if (activos && !confirm('Tienes ' + activos + ' temporizador(es) corriendo. Si sales se detendrán. ¿Salir del modo cocina?')) return;
    timers = []; if (tick) { clearInterval(tick); tick = null; }
    var cap = document.getElementById('modoCocina'); if (cap) cap.remove();
    if (wakeLock) { try { wakeLock.release(); } catch (e) { } wakeLock = null; }
    est = null;
    if (document.getElementById('modal').hidden) document.body.classList.remove('sin-scroll');
  }

  window.ModoCocina = { abrir: abrir, detectarTiempos: detectarTiempos };
})();
