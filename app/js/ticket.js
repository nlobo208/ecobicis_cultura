// Ticket de fin de recorrido: comprobante coleccionable con lo que la persona pedaleó y visitó, y un beneficio con QR (ficticio).
// Todo sale del recorrido real: track GPS, hora de inicio y fin, y los espacios culturales que sumó a su recorrido.
// app.js le pasa sus utilidades con TICKET.config({ porId, fotoUrl, grupoDe, esc, estiloMapa, co2PorKm, aMetros }).
(function () {
  let C = {};
  const config = ctx => { C = ctx; };
  const esc = s => (C.esc ? C.esc(s) : String(s ?? ""));

  // ---------- Track GPS ----------
  /** Suma las distancias entre puntos consecutivos. `coords`: [[lon, lat], …]. */
  function kmDe(coords) {
    let m = 0;
    for (let i = 1; i < coords.length; i++) m += C.aMetros(coords[i - 1], coords[i]);
    return m / 1000;
  }
  /** Douglas–Peucker (tolerancia en metros) para que el trazado guardado sea liviano. */
  function simplificar(coords, tolM = 5) {
    if (coords.length < 3) return coords;
    const k = Math.cos(coords[0][1] * Math.PI / 180), P = c => [c[0] * 111320 * k, c[1] * 110540];
    const pts = coords.map(P), keep = new Uint8Array(coords.length); keep[0] = keep[coords.length - 1] = 1;
    const pila = [[0, coords.length - 1]];
    while (pila.length) {
      const [a, b] = pila.pop(); let max = 0, idx = -1;
      const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
      for (let i = a + 1; i < b; i++) {
        const t = Math.max(0, Math.min(1, ((pts[i][0] - ax) * dx + (pts[i][1] - ay) * dy) / l2));
        const d = Math.hypot(pts[i][0] - (ax + t * dx), pts[i][1] - (ay + t * dy));
        if (d > max) { max = d; idx = i; }
      }
      if (max > tolM && idx > 0) { keep[idx] = 1; pila.push([a, idx], [idx, b]); }
    }
    return coords.filter((_, i) => keep[i]);
  }

  // ---------- Beneficio (ficticio: se arma en el celular, no lo valida ningún comercio) ----------
  function crearBeneficio(km, numero, fin) {
    const pct = km >= 8 ? 20 : km >= 3 ? 15 : 10;
    const vence = new Date(fin.getTime() + 30 * 864e5);
    const letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const azar = Array.from({ length: 3 }, () => letras[Math.floor(Math.random() * letras.length)]).join("");
    return { etiqueta: `${pct}% OFF`, donde: "en tu próximo espacio de la red", vence: vence.toISOString(), codigo: `PDL-${numero}-${azar}` };
  }

  /**
   * Arma el ticket de un recorrido terminado.
   * `rec`: { inicio, track: [[lat, lon, t]…], ruta: [[lon, lat]…] (la planificada, por si no hubo GPS) }
   * `visitados`: [{ id, dwellMin }] solo espacios culturales que la persona sumó a su recorrido.
   */
  function crear({ rec, visitados, numero, fin }) {
    const gps = (rec.track || []).map(p => [p[1], p[0]]);
    const usaGPS = gps.length >= 2, coords = simplificar(usaGPS ? gps : (rec.ruta || []));
    const km = usaGPS ? kmDe(gps) : kmDe(rec.ruta || []);
    const lugares = visitados.map(v => ({ id: v.id, dwellMin: v.dwellMin || 0 }));
    const conFoto = lugares.map(v => ({ v, l: C.porId(v.id) })).filter(x => x.l && x.l.img);
    const propia = conFoto.filter(x => x.l.foto).sort((a, b) => b.v.dwellMin - a.v.dwellMin)[0];
    const heroId = (propia || conFoto.sort((a, b) => b.v.dwellMin - a.v.dwellMin)[0])?.v.id ?? lugares[0]?.id ?? null;
    return { id: `r_${Date.now()}`, numero, inicio: rec.inicio, fin: fin.toISOString(), km, track: coords, fuente: usaGPS ? "gps" : "plan",
      lugares, heroId, beneficio: crearBeneficio(km, numero, fin), usado: false };
  }

  // ---------- Formato ----------
  const TZ = "America/Argentina/Buenos_Aires";
  const fKm = n => n.toLocaleString("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const fFecha = d => d.toLocaleDateString("es-AR", { timeZone: TZ, weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " · ").replace(",", "");
  const fHora = d => d.toLocaleTimeString("es-AR", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false });
  const fVence = d => d.toLocaleDateString("es-AR", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " · ");
  const duracion = (a, b) => { const m = Math.max(1, Math.round((b - a) / 60000)); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min` : `${m} min`; };
  const vencido = t => Date.now() > new Date(t.beneficio.vence).getTime();

  function qrSvg(texto) {
    try { const q = window.qrcode(0, "M"); q.addData(texto); q.make(); return q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); }
    catch { return ""; }                                                 // sin la librería se ve el código escrito
  }
  /** Código de barras decorativo a partir del código del beneficio (cada letra define unas barras gruesas y finas). */
  function barras(texto) {
    let x = 0, r = "";
    for (const ch of String(texto)) for (let b = 0; b < 7; b++) { const w = (ch.charCodeAt(0) >> b) & 1 ? 3 : 1.5; if (b % 2 === 0) r += `<rect x="${x}" y="0" width="${w}" height="22"/>`; x += w + 1; }
    return `<svg class="pt-barras" viewBox="0 0 ${x} 22" preserveAspectRatio="none" aria-hidden="true">${r}</svg>`;
  }
  const lugaresDe = t => t.lugares.map(v => C.porId(v.id)).filter(Boolean);

  // ---------- Plantillas ----------
  const LOGO = `<span class="pt-logo">Pedalito</span>`;
  function talonHTML(t, { solo = false } = {}) {
    const b = t.beneficio, usado = t.usado || vencido(t);
    return `<div class="pt-part pt-stub${solo ? " pt-stub--solo" : ""}${usado ? " is-used" : ""}">
      <div class="pt-col">
        ${LOGO}
        <div><div class="pt-etq">Tu beneficio</div><div class="pt-benef">${esc(b.etiqueta)}</div><div class="pt-donde">${esc(b.donde)}</div></div>
        <div class="pt-qrrow">
          <div class="pt-qr" aria-label="QR del beneficio">${qrSvg(`PEDALITO|${b.codigo}|${b.vence.slice(0, 10)}`)}</div>
          <div class="pt-codigo">${esc(b.codigo)}<br>${usado ? (t.usado ? "Ya usado" : "Vencido") : `Válido hasta<br>${fVence(new Date(b.vence))}`}</div>
        </div>
      </div>
      <div class="pt-map" data-ticket="${esc(t.id)}"><span class="pt-km-mapa">${fKm(t.km)} km</span></div>
    </div>`;
  }

  function ticketHTML(t) {
    const ini = new Date(t.inicio), fin = new Date(t.fin), ls = lugaresDe(t), hero = C.porId(t.heroId);
    const barrios = [...new Set(ls.map(l => l.barrio).filter(Boolean))];
    const nombre = barrios.length ? `Ruta por ${barrios[0]}` : "Recorrido libre";
    const foto = hero?.img ? C.fotoUrl(hero) : "";
    return `<article class="pt-ticket" data-grupo="${hero ? C.grupoDe(hero.categoria) : ""}" aria-label="Ticket del recorrido ${esc(t.numero)}">
      <div class="pt-part pt-main">
        <div class="pt-photo" ${foto ? `style="background-image:url('${esc(foto)}')"` : ""} role="img" aria-label="${esc(hero?.nombre || "")}"></div>
        ${LOGO}
        <div class="pt-band">
          <div class="pt-head"><div class="pt-km">${fKm(t.km)} km</div>
            <div class="pt-meta">${esc(fFecha(ini))}<br>${fHora(ini)} — ${fHora(fin)}${barras(t.beneficio.codigo)}</div></div>
          <div class="pt-fila">
            <div><div class="pt-titulo">${esc(nombre)}</div><div class="pt-sub">${esc(barrios.slice(0, 2).join(" · "))}</div>
              <p class="pt-felic">¡Felicitaciones! Pedaleaste por la cultura de la ciudad.</p>
              <ol class="pt-lista">${ls.map(l => `<li>${esc(C.corto ? C.corto(l.nombre) : l.nombre)}</li>`).join("")}</ol></div>
            <div class="pt-stats">
              <small>Duración</small><b>${duracion(ini, fin)}</b>
              <small>Espacios</small><b>${ls.length} visitado${ls.length === 1 ? "" : "s"}</b>
              <small>CO₂ evitado</small><b>${(t.km * C.co2PorKm).toLocaleString("es-AR", { maximumFractionDigits: 1 })} kg</b>
            </div>
          </div>
          <div class="pt-foot"><span>Pedalito · CABA</span><span>Recorrido Nº ${esc(t.numero)}</span></div>
        </div>
      </div>
      ${talonHTML(t)}
    </article>`;
  }

  // ---------- Evaluación de cada espacio ----------
  const CHIPS = ["Volvería", "Buena muestra", "Fácil dejar la bici", "Mucha gente", "Accesible"];
  function evaluacionHTML(t, calificaciones) {
    const ls = lugaresDe(t);
    const tarjetas = ls.map((l, i) => {
      const c = calificaciones[l.id] || {}, score = c.lugar || 0, chips = c.chips || [];
      return `<div class="pt-eval-card" data-lugar="${l.id}" data-i="${i}"${i ? " hidden" : ""}>
        <div class="pt-eval-foto" ${l.img ? `style="background-image:url('${esc(C.fotoUrl(l))}')"` : ""}>
          <span class="pt-eval-n">${i + 1}</span><div class="pt-eval-nombre">${esc(C.corto ? C.corto(l.nombre) : l.nombre)}</div></div>
        <div class="pt-eval-cuerpo">
          <p class="pt-rate-q">¿Qué tal la visita?</p>
          <div class="pt-scale">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-score="${n}" aria-pressed="${score === n}" aria-label="${n} de 5">${n}</button>`).join("")}</div>
          <div class="pt-ends"><span>Ni fu ni fa</span><span>¡Me encantó!</span></div>
          <div class="pt-chips">${CHIPS.map(x => `<button type="button" data-chip="${esc(x)}" aria-pressed="${chips.includes(x)}">${x}</button>`).join("")}</div>
          <div class="pt-eval-pie"><button type="button" class="pt-skip">Omitir</button>
            <button type="button" class="pt-sig"${score ? "" : " disabled"}>${i === ls.length - 1 ? "Terminar" : "Siguiente"} →</button></div>
        </div></div>`;
    }).join("");
    return `<div class="pt-eval" data-n="${ls.length}">
      <div class="pt-eval-prog" aria-hidden="true">${ls.map((_, i) => `<i${i === 0 ? ' class="on"' : ""}></i>`).join("")}<span>1 de ${ls.length}</span></div>
      ${tarjetas}
      <div class="pt-eval-fin" hidden><b>¡Gracias!</b><p>Tus respuestas nos ayudan a recomendarte mejor.</p></div></div>`;
  }
  /** Muestra la pregunta número `i`; después de la última, el agradecimiento. */
  function irEvaluacion(cont, i) {
    const tarjetas = [...cont.querySelectorAll(".pt-eval-card")], fin = i >= tarjetas.length;
    tarjetas.forEach((k, j) => { k.hidden = j !== i; });
    cont.querySelector(".pt-eval-fin").hidden = !fin;
    cont.querySelectorAll(".pt-eval-prog i").forEach((p, j) => p.classList.toggle("on", j <= Math.min(i, tarjetas.length - 1)));
    const n = cont.querySelector(".pt-eval-prog span"); if (n) n.textContent = fin ? "Listo" : `${i + 1} de ${tarjetas.length}`;
  }
  // ---------- Mapa exacto del talón: calles reales con el trazado y los espacios numerados ----------
  // Cada mapa se dibuja de a uno, se guarda como imagen y se libera: el navegador tiene un tope de mapas vivos
  // (≈16) y, si se pasa, los mapas de la app quedan en negro.
  const cacheMapas = new Map();                                       // id del ticket → { img, pines: [{ x, y, n, inicio }] } (x, y en %)
  let colaMapas = Promise.resolve();
  function pintarEstatico(el, snap) {
    el.style.backgroundImage = `url(${snap.img})`; el.classList.add("pt-estatico");
    snap.pines.forEach(p => {
      const d = document.createElement("div"); d.className = p.inicio ? "pt-inicio pt-pos" : "pin pt-pin pt-pos";
      if (!p.inicio) d.textContent = p.n;
      d.style.left = `${p.x}%`; d.style.top = `${p.y}%`; el.appendChild(d);
    });
  }
  function montarMapas(raiz, tickets) {
    if (!window.maplibregl) return;
    raiz.querySelectorAll(".pt-map[data-ticket]").forEach(el => {
      const t = tickets.find(x => x.id === el.dataset.ticket); if (!t || el.dataset.listo || t.track.length < 2) return;
      el.dataset.listo = "1";
      if (cacheMapas.has(t.id)) { pintarEstatico(el, cacheMapas.get(t.id)); return; }
      colaMapas = colaMapas.catch(() => {}).then(() => new Promise(resolve => {
        const lons = t.track.map(c => c[0]), lats = t.track.map(c => c[1]), lugares = lugaresDe(t);
        lugares.forEach(l => { lons.push(l.lon); lats.push(l.lat); });
        const limites = [[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]];
        const mapa = new maplibregl.Map({ container: el, style: C.estiloMapa, interactive: false, attributionControl: false, preserveDrawingBuffer: true,
          bounds: limites, fitBoundsOptions: { padding: 26, maxZoom: 17 } });
        const encuadrar = () => { mapa.resize(); mapa.fitBounds(limites, { padding: 26, maxZoom: 17, animate: false }); };
        const espera = setTimeout(resolve, 12000);                      // si no llega a dibujarse, sigue con el próximo (el mapa queda vivo)
        setTimeout(encuadrar, 350);
        mapa.on("load", () => {
          encuadrar();
          mapa.addSource("recorrido", { type: "geojson", data: { type: "Feature", geometry: { type: "LineString", coordinates: t.track } } });
          mapa.addLayer({ id: "recorrido", type: "line", source: "recorrido", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#000", "line-width": 4 } });
          mapa.once("idle", () => setTimeout(() => {
            try {
              const w = el.clientWidth || 1, h = el.clientHeight || 1, pos = ll => { const q = mapa.project(ll); return { x: +(100 * q.x / w).toFixed(2), y: +(100 * q.y / h).toFixed(2) }; };
              const snap = { img: mapa.getCanvas().toDataURL("image/jpeg", .88),
                pines: [{ ...pos(t.track[0]), inicio: true }, ...lugares.map((l, i) => ({ ...pos([l.lon, l.lat]), n: i + 1 }))] };
              mapa.remove(); cacheMapas.set(t.id, snap); pintarEstatico(el, snap);
            } catch { /* queda el mapa vivo */ }
            clearTimeout(espera); resolve();
          }, 120));
        });
        const inicio = document.createElement("div"); inicio.className = "pt-inicio";
        new maplibregl.Marker({ element: inicio }).setLngLat(t.track[0]).addTo(mapa);
        lugares.forEach((l, i) => {
          const pin = document.createElement("div"); pin.className = "pin pt-pin"; pin.textContent = i + 1;
          new maplibregl.Marker({ element: pin }).setLngLat([l.lon, l.lat]).addTo(mapa);
        });
      }));
    });
  }
  window.TICKET = { config, crear, ticketHTML, talonHTML, evaluacionHTML, irEvaluacion, montarMapas, vencido };
})();
