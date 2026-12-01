# Horarios de los espacios (búsqueda del 01/12/2026)

La app muestra 331 espacios (los que tienen foto). Antes de esta búsqueda solo 30 tenían horario.
Ahora tienen horario 199. Los horarios se cargaron en `datasets_procesados/hotspots_pedalito.xlsx`,
en la columna `horario` y en tres columnas nuevas: `cerrado`, `fuente_horario` y `url_fuente_horario`.
`codigo/generar_lugares_app.py` las pasa a `app/data/lugares.js`.

`horarios_buscados_2026-12-01.json` tiene cada horario cargado, con su ID de la app, su fuente y el enlace.

## De dónde salen

- Sitio oficial de turismo de la Ciudad (turismo.buenosaires.gob.ar): museos, bares notables y paseos.
- Sitios oficiales de cada lugar (museos nacionales, MACBA, MUNTREF, Museo de la Pasión Boquense, etc.).
- Las 60 bóvedas del Cementerio de la Recoleta llevan el horario del cementerio.
- Plazas, fuentes y calles: "espacio público al aire libre, acceso libre".
- Teatros, salas y clubes: "según programación". Cines: "según cartelera". Se enlaza el sitio oficial.
- Algunos datos vienen de notas periodísticas o páginas con fecha vieja. En esos casos la fecha figura en `fuente_horario`.

## Lo que falta

Quedan 132 sin horario: sobre todo edificios históricos que se ven desde afuera, 19 bares sin horario publicado,
11 museos, 9 centros culturales, universidades y algunas iglesias. No se inventó ningún dato: si no se encontró
una fuente, el campo queda vacío y la app dice "Todavía no tenemos el horario de este espacio".
