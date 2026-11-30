# Depuración de hotspots_pedalito (v4, 30/11/2026)

Archivo: `hotspots_pedalito_depuracion_v4.xlsx`. El original `hotspots_pedalito.xlsx` no se modificó. Ninguna fila se borró: el resultado está en columnas nuevas. La clave es `fila_id`, porque `ID` se repite entre las dos fuentes.

## Qué tiene
- **Pertinencia sugerida** (alta, media, baja, revisar, excluir_sugerido), asignada con reglas por categoría y nombre. Excluye salud, bibliotecas institucionales y espacios de formación. Las reglas están en la hoja `criterios`.
- **Prioridad de verificación**: 1 = alta (534), 2 = media cultural (755), 3 = gastronomía (1.694).
- **Verificación de existencia** en las columnas `existe_verificado`, `nombre_actual_en_direccion`, `fuente_verificacion`, `fecha_verificacion` y `notas_verificacion`.

## Estado
| Resultado | Prioridad 1 | Prioridad 2 |
|---|---|---|
| Existe (Google, OpenStreetMap o BA Data) | 321 | 185 |
| Cerrado permanentemente | 42 | 0 |
| Cerrado temporalmente | 12 | 0 |
| No encontrado / sin ficha clara | 50 | 0 |
| Revisar a mano (otro rubro, otra dirección, fuera de CABA) | 70 | 0 |
| Pendiente | 38 | 568 |

Además hay 3 filas del piloto marcadas como "si" (1 en prioridad 1 y 2 en prioridad 2). La prioridad 3 (gastronomía) no se verificó.

## Fuentes
- Google, panel de empresa (búsqueda por nombre y dirección, 23 y 24/11/2026).
- OpenStreetMap contributors. (2026). *OpenStreetMap* [Base de datos]. https://www.openstreetmap.org. Se cruzó por nombre a 150 m o menos y se revisaron a mano los falsos positivos.
- Gobierno de la Ciudad de Buenos Aires. (2025). *Bibliotecas* [Conjunto de datos]. Buenos Aires Data. https://data.buenosaires.gob.ar/dataset/bibliotecas

Que un lugar no aparezca en OpenStreetMap no prueba que haya cerrado. Los pendientes se pueden seguir verificando en Google en tandas chicas.
