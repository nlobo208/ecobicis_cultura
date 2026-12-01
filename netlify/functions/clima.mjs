// Función de Netlify: clima actual de un punto (OpenWeather).
// La clave vive solo en el servidor (variable OPENWEATHER_API_KEY de Netlify): el navegador nunca la ve.
//
//   GET ?lat=-34.59&lon=-58.39 → respuesta de OpenWeather "data/2.5/weather" (metric, español)

export default async (req) => {
  if (req.method !== "GET") return Response.json({ error: "Usá GET" }, { status: 405 });

  const clave = process.env.OPENWEATHER_API_KEY;
  if (!clave) return Response.json({ error: "Falta la variable OPENWEATHER_API_KEY en Netlify" }, { status: 500 });

  const q = new URL(req.url).searchParams;
  const lat = Number(q.get("lat")), lon = Number(q.get("lon"));
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return Response.json({ error: "Pasá lat y lon válidos" }, { status: 400 });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=es&appid=${encodeURIComponent(clave)}`;
    const r = await fetch(url);
    if (!r.ok) return Response.json({ error: `OpenWeather respondió ${r.status}` }, { status: 502 });
    return Response.json(await r.json(), { headers: { "Cache-Control": "public, max-age=600" } });
  } catch (err) {
    return Response.json({ error: "No se pudo consultar OpenWeather", detalle: String(err) }, { status: 502 });
  }
};
