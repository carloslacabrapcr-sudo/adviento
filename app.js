(() => {
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const PREVIEW = CONFIG.desbloquearTodo || params.has("preview");
  const MOVIMIENTO_REDUCIDO = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOTAL = CONFIG.totalDias;

  // ---------- Diseño de cada casilla ----------
  const COLOR = {
    1: "beige", 2: "rosa", 3: "beige", 4: "salvia", 5: "salvia", 6: "verde", 7: "rojo", 8: "verde",
    9: "verde", 10: "rojo", 11: "verde", 12: "rosa", 13: "rojo", 14: "salvia", 15: "rojo", 16: "rojo",
    17: "rosa", 18: "salvia", 19: "beige", 20: "rosa", 21: "rosa", 22: "verde", 23: "salvia", 24: "rosa", 25: "beige",
  };
  const ANCHAS = [1, 3, 4, 12], ALTAS = [6, 10, 11, 13, 15, 19, 22];
  function variante(n) {
    if (n === 24) return 0;
    if (n === 25) return 3;
    if (ANCHAS.includes(n)) return 2;
    if (ALTAS.includes(n)) return n % 2 ? 1 : 3;
    return [0, 1, 0, 3][n % 4];
  }
  const ESQUINA = (n) => ["tl", "br", "tr", "bl"][n % 4];

  // ---------- Dibujo del regalo (SVG) ----------
  function svgRegalo(v) {
    const lazo = (y) =>
      `<path class="g-lazo" d="M50 ${y}C43 ${y - 13} 26 ${y - 17} 27 ${y - 7}C28 ${y} 42 ${y + 1} 50 ${y}Z"/>` +
      `<path class="g-lazo" d="M50 ${y}C57 ${y - 13} 74 ${y - 17} 73 ${y - 7}C72 ${y} 58 ${y + 1} 50 ${y}Z"/>` +
      `<rect class="g-lazo" x="45.5" y="${y - 4.5}" width="9" height="8" rx="2.5"/>`;
    const tapa = (x, y, w, h) =>
      `<g class="g-tapa"><rect class="g-caja" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="rgba(255,255,255,.22)"/>` +
      `<rect class="g-cinta" x="45" y="${y}" width="10" height="${h}"/>${lazo(y)}</g>`;
    const caja = (x, y, w, h, alt) =>
      `<rect class="${alt ? "g-caja2" : "g-caja"}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>` +
      `<rect class="g-sombra" x="${x}" y="${y}" width="${w}" height="5"/>` +
      `<rect class="${alt ? "g-cinta2" : "g-cinta"}" x="45" y="${y}" width="10" height="${h}"/>`;
    const corazon = (y) => `<path class="g-corazon" d="M50 ${y + 7}C37 ${y - 1} 41 ${y - 12} 50 ${y - 5}C59 ${y - 12} 63 ${y - 1} 50 ${y + 7}Z"/>`;

    let cuerpo, top;
    if (v === 1) { cuerpo = caja(28, 38, 44, 54); top = tapa(24, 27, 52, 13); }
    else if (v === 2) {
      cuerpo = caja(8, 58, 84, 34) + `<rect class="g-cinta" x="8" y="71" width="84" height="8"/>`;
      top = tapa(4, 47, 92, 13);
    } else if (v === 3) { cuerpo = caja(12, 66, 76, 26, true) + caja(26, 45, 48, 21); top = tapa(22, 35, 56, 12); }
    else { cuerpo = caja(18, 46, 64, 46); top = tapa(13, 34, 74, 13); }
    const yTapa = { 0: 34, 1: 27, 2: 47, 3: 35 }[v];
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse class="g-sombra" cx="50" cy="93" rx="40" ry="3"/>` +
      `<g class="g-cuerpo">${cuerpo}${corazon(yTapa + 6)}${top}</g></svg>`;
  }

  // ---------- Fechas ----------
  // Para probar otro día: ?fecha=2026-12-05
  function calcularHoy() {
    const f = params.get("fecha");
    if (f) { const [y, m, d] = f.split("-").map(Number); return new Date(y, m - 1, d, 12); }
    return new Date();
  }
  const HOY = calcularHoy();
  const fechaDia = (n) => new Date(CONFIG.anio, 11, n);
  const disponible = (n) => PREVIEW || HOY >= fechaDia(n);
  const esHoy = (n) => HOY.getFullYear() === CONFIG.anio && HOY.getMonth() === 11 && HOY.getDate() === n;
  function diasHasta(n) {
    const a = new Date(HOY.getFullYear(), HOY.getMonth(), HOY.getDate());
    return Math.round((fechaDia(n) - a) / 86400000);
  }

  // ---------- Días ya abiertos (en este navegador) ----------
  const KEY = "adviento-abiertos-" + CONFIG.anio;
  function leerAbiertos() {
    try { return new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { return new Set(); }
  }
  function marcarAbierto(n) {
    const s = leerAbiertos(); s.add(n);
    try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch {}
  }

  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CANDADO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z"/></svg>';

  // ---------- Portada ----------
  function pintarPortada() {
    $("#para-quien").textContent = CONFIG.paraQuien;
    $("#anio").textContent = CONFIG.anio;
    const abiertos = leerAbiertos();
    let pendientes = 0;
    for (let n = 1; n <= TOTAL; n++) if (disponible(n) && !abiertos.has(n)) pendientes++;

    let txt;
    const hastaInicio = diasHasta(1);
    if (hastaInicio > 0 && !PREVIEW) txt = hastaInicio === 1 ? "¡Empieza mañana!" : `Empieza en ${hastaInicio} días`;
    else if (HOY >= fechaDia(TOTAL + 1) && !PREVIEW) txt = "¡Feliz Navidad! Puedes volver a abrir cualquier día";
    else if (pendientes === 0) txt = "Ya lo has abierto todo por hoy. Vuelve mañana ❤";
    else if (pendientes === 1) txt = "Tienes un regalo esperándote";
    else txt = `Tienes ${pendientes} regalos esperándote`;
    $("#subtitulo").innerHTML = esc(txt) + (PREVIEW ? '<br><span class="chip">Vista previa: todo desbloqueado</span>' : "");
  }

  // ---------- Calendario ----------
  function pintarCalendario() {
    const cont = $("#calendario");
    cont.innerHTML = "";
    const abiertos = leerAbiertos();
    for (let n = 1; n <= TOTAL; n++) {
      const libre = disponible(n);
      const estado = !libre ? "bloqueado" : abiertos.has(n) ? "abierto" : esHoy(n) ? "hoy" : "listo";
      const b = document.createElement("button");
      b.type = "button";
      b.className = `casilla c-${COLOR[n] || "rosa"} n-${ESQUINA(n)} ${estado}`;
      b.style.gridArea = "d" + n;
      b.dataset.dia = n;
      b.setAttribute("aria-label", `Día ${n}` + (estado === "bloqueado" ? ", todavía cerrado" : estado === "abierto" ? ", ya abierto" : ", listo para abrir"));
      b.innerHTML =
        `<span class="num">${n}</span><span class="gift">${svgRegalo(variante(n))}</span>` +
        (estado === "bloqueado" ? `<span class="candado">${CANDADO}</span>` : "") +
        (estado === "hoy" ? '<span class="etiqueta-hoy">¡Hoy!</span>' : "") +
        ((DIAS[n] || {}).decoracion === "aniversario" ? ADORNO_CASILLA : "");
      if ((DIAS[n] || {}).decoracion === "aniversario") b.classList.add("especial");
      b.addEventListener("click", () => pulsar(n, b, estado));
      cont.appendChild(b);
    }
    pintarPortada();
  }

  // ---------- Aviso ----------
  let avisoTimer;
  function aviso(txt) {
    const el = $("#aviso");
    el.textContent = txt;
    el.classList.add("visible");
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => el.classList.remove("visible"), 2600);
  }
  function fraseBloqueado(n) {
    const d = diasHasta(n);
    const frases = [
      d === 1 ? "Este se abre mañana… paciencia ❤" : `Faltan ${d} días para este… paciencia ❤`,
      "¡Eh! Sin trampas, aún no toca 😏",
      `Este es para el ${n} de diciembre`,
      "Ni se te ocurra… todavía 🙈",
    ];
    return frases[Math.floor(Math.random() * frases.length)];
  }

  // ---------- Sonidos (generados con Web Audio, sin archivos) ----------
  const Sonido = (() => {
    let ctx = null;
    let activo = true;
    try { activo = localStorage.getItem("adviento-sonido") !== "0"; } catch {}

    function audio() {
      if (!activo) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }

    function ruido(a, t0, dur, vol, f0, f1 = f0, q = 0.9) {
      const len = Math.ceil(a.sampleRate * dur);
      const buf = a.createBuffer(1, len, a.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const s = a.createBufferSource(); s.buffer = buf;
      const f = a.createBiquadFilter(); f.type = "bandpass"; f.Q.value = q;
      const g = a.createGain();
      const t = a.currentTime + t0;
      f.frequency.setValueAtTime(f0, t);
      f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f).connect(g).connect(a.destination);
      s.start(t); s.stop(t + dur + 0.05);
    }

    function tono(a, t0, freq, dur, vol, tipo = "sine", freqFin) {
      const o = a.createOscillator(); o.type = tipo;
      const g = a.createGain();
      const t = a.currentTime + t0;
      o.frequency.setValueAtTime(freq, t);
      if (freqFin) o.frequency.exponentialRampToValueAtTime(freqFin, t + dur * 0.6);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(a.destination);
      o.start(t); o.stop(t + dur + 0.05);
    }

    return {
      get activo() { return activo; },
      alternar() {
        activo = !activo;
        try { localStorage.setItem("adviento-sonido", activo ? "1" : "0"); } catch {}
        if (activo) this.campanita();
        return activo;
      },
      preparar() { audio(); },                                   // hay que llamarlo dentro del clic (iPhone)
      vuelo() { const a = audio(); if (a) ruido(a, 0, 0.55, 0.18, 350, 1600, 0.7); },
      sacudir() {                                                // papel de regalo arrugándose
        const a = audio(); if (!a) return;
        for (let k = 0; k < 5; k++) ruido(a, k * 0.11 + Math.random() * 0.03, 0.09, 0.32, 2600 + Math.random() * 1800, 1800, 1.2);
      },
      abrir() {                                                  // pop + campanitas + destellos
        const a = audio(); if (!a) return;
        tono(a, 0, 320, 0.16, 0.35, "sine", 980);
        ruido(a, 0, 0.08, 0.4, 1400, 900, 0.8);
        [1046.5, 1318.5, 1568, 2093].forEach((f, i) => {
          tono(a, 0.1 + i * 0.075, f, 1.3, 0.13, "triangle");
          tono(a, 0.1 + i * 0.075, f * 2, 0.8, 0.04, "sine");
        });
        for (let k = 0; k < 7; k++) tono(a, 0.45 + k * 0.08 + Math.random() * 0.05, 2200 + Math.random() * 1600, 0.35, 0.035, "sine");
      },
      no() {                                                     // "bonk" suave
        const a = audio(); if (!a) return;
        tono(a, 0, 196, 0.16, 0.22, "triangle", 150);
        tono(a, 0.13, 165, 0.2, 0.18, "triangle", 120);
      },
      campanita() { const a = audio(); if (a) { tono(a, 0, 1568, 0.6, 0.1, "triangle"); tono(a, 0.08, 2093, 0.7, 0.08, "triangle"); } },
    };
  })();

  const botonSonido = $("#sonido");
  function pintarBotonSonido() {
    botonSonido.classList.toggle("apagado", !Sonido.activo);
    botonSonido.setAttribute("aria-label", Sonido.activo ? "Silenciar sonidos" : "Activar sonidos");
    botonSonido.setAttribute("aria-pressed", String(!Sonido.activo));
  }
  botonSonido.addEventListener("click", () => { Sonido.alternar(); pintarBotonSonido(); });
  pintarBotonSonido();

  // ---------- Pulsar una casilla ----------
  let animando = false;
  function pulsar(n, el, estado) {
    if (animando) return;
    Sonido.preparar();
    if (estado === "bloqueado") {
      Sonido.no();
      el.classList.remove("no"); void el.offsetWidth; el.classList.add("no");
      aviso(fraseBloqueado(n));
      return;
    }
    if (estado === "abierto" || MOVIMIENTO_REDUCIDO) { irADia(n); return; }
    animarApertura(n, el);
  }

  function animarApertura(n, el) {
    animando = true;
    const ap = $("#apertura");
    const r = el.getBoundingClientRect();
    const c = el.cloneNode(true);
    c.classList.remove("hoy", "listo");
    c.classList.add("abriendo");
    c.querySelector(".etiqueta-hoy")?.remove();
    c.removeAttribute("style");
    c.tabIndex = -1;
    const poner = (t, l, w, h) => Object.assign(c.style, { top: t + "px", left: l + "px", width: w + "px", height: h + "px" });
    poner(r.top, r.left, r.width, r.height);
    ap.appendChild(c);
    ap.classList.add("activo");
    el.style.visibility = "hidden";
    void c.offsetWidth;

    const s = Math.min(innerWidth * 0.78, innerHeight * 0.56, 380);
    const pasos = [
      [20, () => { ap.classList.add("fase-centro"); poner((innerHeight - s) / 2, (innerWidth - s) / 2, s, s); Sonido.vuelo(); }],
      [700, () => { ap.classList.add("fase-sacudir"); Sonido.sacudir(); }],
      [1320, () => { ap.classList.remove("fase-sacudir"); ap.classList.add("fase-abrir"); confeti(); Sonido.abrir(); }],
      [2250, () => { ap.classList.add("fase-expandir"); poner(0, 0, innerWidth, innerHeight); }],
      [2700, () => irADia(n)],
      [3250, () => { ap.className = "apertura"; c.remove(); el.style.visibility = ""; animando = false; }],
    ];
    pasos.forEach(([t, f]) => setTimeout(f, t));
  }

  function confeti() {
    const cont = $("#confeti");
    const colores = ["#b5484c", "#f2b8bf", "#a9b08f", "#3f5e4c", "#d9c5ae", "#e9a3ab"];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 60; i++) {
      const s = document.createElement("span");
      const ang = Math.random() * Math.PI * 2;
      const dist = 140 + Math.random() * Math.min(innerWidth, 760) * 0.55;
      const tipo = i % 5;
      if (tipo === 0) { s.className = "cz"; s.textContent = "❤"; s.style.setProperty("--t", `${14 + Math.random() * 14}px`); }
      else {
        s.style.setProperty("--t", `${6 + Math.random() * 6}px`);
        s.style.setProperty("--h", tipo === 1 ? 1 : 1.8);
        s.style.setProperty("--br", tipo === 1 ? "50%" : "2px");
      }
      s.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      s.style.setProperty("--dy", `${Math.sin(ang) * dist * 0.8 + 140}px`);
      s.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
      s.style.setProperty("--col", colores[i % colores.length]);
      s.style.setProperty("--dur", `${1.5 + Math.random() * 1.2}s`);
      s.style.setProperty("--del", `${Math.random() * 0.15}s`);
      frag.appendChild(s);
    }
    cont.appendChild(frag);
    setTimeout(() => (cont.innerHTML = ""), 3200);
  }

  // ---------- Página del día ----------
  let desdeCalendario = false;
  function irADia(n) { desdeCalendario = true; location.hash = "dia-" + n; }
  function cerrar() {
    if (desdeCalendario) { desdeCalendario = false; history.back(); }
    else { history.replaceState(null, "", location.pathname + location.search); ruta(); }
  }

  function htmlVideo(v) {
    const yt = v.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/);
    if (yt) return `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="Vídeo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    return `<video controls playsinline preload="metadata" src="${esc(v)}#t=0.1"></video>`;
  }

  // ---------- Decoración de aniversario (corazones y flores) ----------
  const P = { rosa: "#f2b8bf", coral: "#ec8f95", rojo: "#b5484c", crema: "#fff6ee", amarillo: "#f6c453", salvia: "#a9b08f", verde: "#3f5e4c" };
  const flor = (x, y, r, c, rot = 0, centro = P.amarillo) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    [0, 72, 144, 216, 288].map((a) => `<ellipse cy="${-r * 0.6}" rx="${r * 0.42}" ry="${r * 0.62}" fill="${c}" transform="rotate(${a})"/>`).join("") +
    `<circle r="${r * 0.3}" fill="${centro}"/><circle r="${r * 0.12}" cx="${-r * 0.08}" cy="${-r * 0.08}" fill="#fff" opacity=".6"/></g>`;
  const hoja = (x, y, rot, s = 1, c = P.salvia) =>
    `<path d="M0 0c6-8 18-8 24 0-6 8-18 8-24 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/>`;
  const corazon = (x, y, s, c, rot = 0) =>
    `<path d="M0 4C-2-3-11-2-11 5c0 6 7 10 11 13 4-3 11-7 11-13 0-7-9-8-11-1Z" fill="${c}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/>`;

  const RAMO = (girado) => `<svg class="ramo${girado ? " girado" : ""}" viewBox="0 0 120 120" aria-hidden="true">
    ${hoja(40, 58, -20, 1.3)}${hoja(58, 40, -70, 1.3, P.verde)}${hoja(30, 34, -45, 1.1)}${hoja(62, 62, 20, 1.1, P.verde)}
    ${flor(36, 36, 22, P.rosa, 10)}${flor(70, 28, 15, P.crema, 30, P.coral)}${flor(28, 72, 14, P.coral, 0)}
    ${corazon(74, 64, 1.1, P.rojo, 12)}</svg>`;

  const GUIRNALDA = (() => {
    let s = `<path d="M-10 40C40 18 80 52 130 34s90-18 140 2 90 16 140-4 90-16 140 4 60 14 80 8" fill="none" stroke="${P.verde}" stroke-width="2.5" stroke-linecap="round"/>`;
    const colores = [P.rosa, P.crema, P.coral, P.rosa, P.crema, P.coral, P.rosa, P.crema];
    for (let i = 0; i < 8; i++) {
      const x = 20 + i * 80, y = 36 + (i % 2 ? -8 : 6);
      s += hoja(x - 22, y + 2, -15, 0.9) + hoja(x + 6, y - 4, 25, 0.9, P.salvia);
      s += i % 3 === 2 ? corazon(x, y - 4, 1.2, P.crema) : flor(x, y, i % 2 ? 13 : 16, colores[i], i * 23, i % 3 === 1 ? P.rojo : P.amarillo);
    }
    return `<svg class="guirnalda" viewBox="0 0 640 64" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`;
  })();

  const ADORNO_CASILLA = `<span class="adorno-casilla" aria-hidden="true"><svg viewBox="0 0 60 60">
    ${hoja(12, 44, -40, 0.8)}${hoja(26, 50, -10, 0.7, P.salvia)}${flor(18, 42, 10, P.rosa, 15)}${flor(34, 48, 7, P.crema, 40, P.coral)}</svg>
    <i></i><i></i><i></i></span>`;

  let lluviaTimer;
  function lluviaDeAmor(activa) {
    const cont = $("#lluvia"), delante = $("#lluvia-delante");
    clearInterval(lluviaTimer);
    cont.innerHTML = delante.innerHTML = "";
    if (!activa || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const uno = (retraso = 0) => {
      const el = document.createElement("span");
      const esFlor = Math.random() < 0.35;
      const c = [P.rosa, P.coral, P.rojo, P.crema][Math.floor(Math.random() * 4)];
      const alFrente = Math.random() < 0.3;
      el.className = "gota";
      el.innerHTML = `<svg viewBox="-14 -14 28 34">${esFlor ? flor(0, 0, 11, c === P.rojo ? P.rosa : c, 0) : corazon(0, -4, 1, c)}</svg>`;
      const tam = alFrente ? 10 + Math.random() * 8 : 12 + Math.random() * 20;
      el.style.cssText = `left:${Math.random() * 100}%;width:${tam}px;--dur:${7 + Math.random() * 6}s;--del:${retraso}s;--x:${(Math.random() - 0.5) * 120}px;--r:${(Math.random() - 0.5) * 140}deg`;
      el.addEventListener("animationend", () => el.remove());
      (alFrente ? delante : cont).appendChild(el);
    };
    for (let i = 0; i < 14; i++) uno(-Math.random() * 10);
    lluviaTimer = setInterval(() => { if (cont.childElementCount + delante.childElementCount < 26) uno(); }, 650);
  }

  function decorar(d) {
    const aniv = d.decoracion === "aniversario";
    $(".carta").classList.toggle("aniversario", aniv);
    $("#dia-adorno").innerHTML = aniv
      ? `<p class="aniv-cinta"><span>♥</span> Nuestro aniversario <span>♥</span></p>`
      : "";
    $("#dia-adorno-fin").innerHTML = aniv
      ? `<svg class="separador" viewBox="0 0 240 40" aria-hidden="true"><path d="M10 22c40-14 60 10 100 0M130 22c40-10 60 14 100 0" fill="none" stroke="${P.salvia}" stroke-width="2" stroke-linecap="round"/>${hoja(78, 16, -20, 0.7)}${hoja(140, 22, 20, 0.7, P.verde)}${flor(96, 18, 8, P.rosa)}${flor(144, 18, 7, P.coral, 30)}${corazon(120, 12, 1.1, P.rojo)}</svg>`
      : "";
    const cab = $("#carta-cabecera");
    cab.querySelector(".guirnalda")?.remove();
    if (aniv) cab.insertAdjacentHTML("beforeend", GUIRNALDA);
    lluviaDeAmor(aniv);
  }

  // ---------- Vale / cupón del regalo ----------
  const DIBUJOS_VALE = {
    // Plato con nigiris, un maki y palillos
    sushi: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="58" cy="62" rx="50" ry="17" fill="#2f3a36"/>
      <ellipse cx="58" cy="59" rx="50" ry="17" fill="#3f4c47"/>
      <g transform="translate(20 38)">
        <rect x="0" y="10" width="34" height="16" rx="8" fill="#fffaf2" stroke="#d9cfbf" stroke-width="1.5"/>
        <path d="M-2 13c4-11 34-11 38 0 0 3-6 4-19 4S-2 16-2 13Z" fill="#f2896b"/>
        <path d="M6 7l4 8M14 5l3 10M22 5l2 10M29 7l1 8" stroke="#ffd2c2" stroke-width="2" stroke-linecap="round"/>
        <rect x="13" y="4" width="8" height="22" rx="1.5" fill="#24302b"/>
      </g>
      <g transform="translate(58 36)">
        <rect x="0" y="10" width="34" height="16" rx="8" fill="#fffaf2" stroke="#d9cfbf" stroke-width="1.5"/>
        <path d="M-2 13c4-11 34-11 38 0 0 3-6 4-19 4S-2 16-2 13Z" fill="#f6b04a"/>
        <path d="M6 7l4 8M14 5l3 10M22 5l2 10M29 7l1 8" stroke="#ffe2a8" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g transform="translate(88 60)">
        <circle r="11" fill="#24302b"/><circle r="8" fill="#fffaf2"/><circle r="4" fill="#f2896b"/>
        <circle cx="-2" cy="2" r="1.6" fill="#8fb48a"/>
      </g>
      <path d="M8 22 72 6M12 28 76 13" stroke="#b07a4a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M8 22 22 18.5M12 28 26 24.5" stroke="#b5484c" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
    regalo: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="30" y="36" width="60" height="44" rx="5" fill="var(--gc)"/>
      <rect x="25" y="26" width="70" height="14" rx="4" fill="var(--gc)"/>
      <rect x="54" y="26" width="12" height="54" fill="var(--gr)"/>
      <path d="M60 26c-10-18-30-12-20-2 4 4 14 3 20 2Zm0 0c10-18 30-12 20-2-4 4-14 3-20 2Z" fill="var(--gb)"/>
    </svg>`,
  };

  function vale(n, d) {
    const dibujo = DIBUJOS_VALE[d.vale] || DIBUJOS_VALE.regalo;
    return `<div class="vale">
      <div class="vale-cuerpo">
        <span class="vale-et">Vale por</span>
        <p class="vale-txt">${esc(d.regalo)}</p>
        <div class="vale-datos">
          <span><b>Para</b> ${esc(CONFIG.paraQuien.replace(/^para\s+/i, "")) || "ti"}</span>
          <span><b>Válido</b> cuando tú quieras</span>
        </div>
      </div>
      <div class="vale-talon">
        <div class="vale-dibujo">${dibujo}</div>
        <span class="vale-num">Nº ${String(n).padStart(2, "0")}</span>
      </div>
      <span class="vale-sello">Canjeable</span>
    </div>`;
  }

  function pintarDia(n) {
    const d = DIAS[n] || {};
    $(".carta").className = `carta c-${COLOR[n] || "rosa"}`;
    $("#dia-num").textContent = n;
    $("#carta-regalo").innerHTML = svgRegalo(variante(n));
    $("#dia-titulo").textContent = d.titulo || `Día ${n}`;

    const fotos = (d.fotos || []).map((f) => (typeof f === "string" ? { src: f } : f));
    const gal = $("#dia-galeria");
    if (fotos.length) {
      gal.innerHTML =
        '<div class="galeria">' +
        fotos.map((f, i) => `<figure><div class="polaroid">${d.decoracion === "aniversario" ? RAMO(false) + RAMO(true) : ""}<img src="${esc(f.src)}" alt="Foto ${i + 1} del día ${n}" ${i ? 'loading="lazy"' : ""}>${f.pie ? `<figcaption>${esc(f.pie)}</figcaption>` : ""}</div></figure>`).join("") +
        "</div>" +
        (fotos.length > 1 ? '<div class="puntos">' + fotos.map((_, i) => `<button type="button" aria-label="Foto ${i + 1}" class="${i ? "" : "activo"}"></button>`).join("") + "</div>" : "");
      const carr = gal.querySelector(".galeria");
      const puntos = [...gal.querySelectorAll(".puntos button")];
      const paso = () => carr.querySelector("figure").offsetWidth + 16;
      puntos.forEach((p, i) => p.addEventListener("click", () => carr.scrollTo({ left: i * paso() })));
      carr.addEventListener("scroll", () => {
        const i = Math.round(carr.scrollLeft / paso());
        puntos.forEach((p, j) => p.classList.toggle("activo", i === j));
      }, { passive: true });
    } else gal.innerHTML = "";

    const videos = [].concat(d.video || []).filter(Boolean);
    $("#dia-video").innerHTML = videos.map((v) => `<div class="video">${htmlVideo(v)}</div>`).join("");

    $("#dia-texto").innerHTML = (d.texto || "")
      .trim().split(/\n\s*\n/).filter(Boolean)
      .map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");

    $("#dia-regalo").innerHTML = d.regalo ? vale(n, d) : "";
    $("#dia-firma").textContent = CONFIG.firma || "";
    decorar(d);
  }

  function abrirVista(n) {
    pintarDia(n);
    marcarAbierto(n);
    const v = $("#dia");
    v.scrollTop = 0;
    v.classList.add("visible");
    v.setAttribute("aria-hidden", "false");
    document.body.classList.add("bloqueado-scroll");
    setTimeout(() => $("#volver").focus({ preventScroll: true }), 400);
  }

  function cerrarVista() {
    const v = $("#dia");
    if (!v.classList.contains("visible")) return;
    v.classList.remove("visible");
    v.setAttribute("aria-hidden", "true");
    document.body.classList.remove("bloqueado-scroll");
    v.querySelectorAll("video").forEach((x) => x.pause());
    setTimeout(() => { if (!v.classList.contains("visible")) { $("#dia-video").innerHTML = ""; lluviaDeAmor(false); } }, 500);
    pintarCalendario();
  }

  function ruta() {
    const m = location.hash.match(/^#dia-(\d+)$/);
    if (m) {
      const n = Number(m[1]);
      if (n >= 1 && n <= TOTAL && disponible(n)) { abrirVista(n); return; }
      if (n >= 1 && n <= TOTAL) aviso(fraseBloqueado(n));
      history.replaceState(null, "", location.pathname + location.search);
    }
    cerrarVista();
  }

  $("#volver").addEventListener("click", cerrar);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("#dia").classList.contains("visible")) cerrar();
  });
  window.addEventListener("hashchange", ruta);

  // ---------- Nieve de colores suaves ----------
  function nieve() {
    if (MOVIMIENTO_REDUCIDO) return;
    const c = $("#nieve");
    const ctx = c.getContext("2d");
    const colores = ["#e9a3ab", "#a9b08f", "#d9c5ae", "#f2b8bf"];
    let w, h;
    const copos = Array.from({ length: innerWidth < 700 ? 34 : 70 }, (_, i) => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 2.4 + 1.2,
      v: Math.random() * 0.45 + 0.2, f: Math.random() * Math.PI * 2, a: Math.random() * 0.35 + 0.35,
      col: colores[i % colores.length],
    }));
    function tam() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    tam();
    addEventListener("resize", tam);
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of copos) {
        p.y += p.v / h; p.f += 0.01;
        if (p.y > 1.02) { p.y = -0.02; p.x = Math.random(); }
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(p.x * w + Math.sin(p.f) * 14, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  pintarCalendario();
  nieve();
  ruta();
})();
