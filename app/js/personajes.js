// Pedalito · los personajes: un pibe y una piba en bici, en distintos colores.
// Se elige uno al azar (género y color) cada vez que aparece: en la bienvenida pedalea de izquierda a derecha, y al llegar
// a un lugar o a una estación entra pedaleando, hace un willy con el cartel "¡Llegaste a …!" y se va.
//
// Para sumar un color nuevo: copiar los PNG a img/personajes/ y agregar sus líneas en LISTA.
//   · hoja: hoja de 8 cuadros (4 por fila: fila 0 = mujer, fila 1 = hombre) para el pedaleo
//   · willy: imagen fija del personaje haciendo un willy
(function () {
  const LISTA = [
    { genero: "mujer", color: "rosa", hoja: "hoja-frames-rosa.png", fila: 0, willy: "pedalito-mujer-rosa-willy.png" },
    { genero: "hombre", color: "rosa", hoja: "hoja-frames-rosa.png", fila: 1, willy: "pedalito-hombre-willy.png" }
  ];
  const ruta = f => `img/personajes/${f}`;
  const elegir = () => LISTA[Math.floor(Math.random() * LISTA.length)];
  /** Pone la hoja de cuadros en un elemento .pj-sprite (la animación de CSS va pasando los 4 cuadros de la fila). */
  function pintarSprite(el, p) { el.style.backgroundImage = `url("${ruta(p.hoja)}")`; el.style.backgroundPositionY = p.fila ? "100%" : "0%"; }

  /** Los dos personajes (uno por género, color al azar) haciendo un willy: para la tapa del pasaporte. */
  function portada() {
    return `<div class="pas-pj" aria-hidden="true">${["hombre", "mujer"].map(g => {
      const c = LISTA.filter(p => p.genero === g), p = c[Math.floor(Math.random() * c.length)];
      return `<img src="${ruta(p.willy)}" alt="">`;
    }).join("")}</div>`;
  }

  // ---------- Bienvenida: entra pedaleando de izquierda a derecha y después aparece el "Bienvenido" ----------
  function bienvenida() {
    const rider = document.querySelector("#bv-rider"), pista = document.querySelector(".bv-pista"); if (!rider) return;
    pintarSprite(rider, elegir());
    pista.classList.remove("corre"); void pista.offsetWidth; pista.classList.add("corre");        // reinicia la animación
    const centro = document.querySelector(".bienvenida-centro");
    centro.style.animation = "none"; void centro.offsetWidth; centro.style.animation = "";
  }

  // ---------- Llegada: entra pedaleando, hace un willy con el cartel y se va ----------
  let timers = [];
  function celebrar(texto) {
    const el = document.querySelector("#celebracion"), sprite = el.querySelector("#cel-sprite"), willy = el.querySelector("#cel-willy"), p = elegir();
    timers.forEach(clearTimeout); timers = [];
    el.querySelector("#celebracion-texto").textContent = texto;
    pintarSprite(sprite, p); willy.src = ruta(p.willy);
    sprite.hidden = false; willy.hidden = true;
    el.classList.remove("entra", "willy", "sale"); el.hidden = false; void el.offsetWidth;
    el.classList.add("entra");                                                                     // llega pedaleando
    timers.push(setTimeout(() => { sprite.hidden = true; willy.hidden = false; el.classList.add("willy"); }, 1300));   // willy + cartel
    timers.push(setTimeout(() => { el.classList.remove("willy"); sprite.hidden = false; willy.hidden = true; el.classList.add("sale"); }, 3300));   // se va pedaleando
    timers.push(setTimeout(() => { el.hidden = true; el.classList.remove("entra", "willy", "sale"); }, 4500));
  }

  window.PERSONAJES = { LISTA, elegir, pintarSprite, portada, bienvenida, celebrar };
})();
