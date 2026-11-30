# Pedalito 🚲

**Pedalito conecta la movilidad sustentable con la cultura de Buenos Aires.** Una aplicación que propone recorridos culturales en EcoBici a partir de los intereses de cada persona, su ubicación y el tiempo disponible.

> Proyecto universitario · Universidad de San Andrés · K576 IA aplicada al diseño de productos digitales · 2026

**Integrantes:** Nicolás Lobo · Belén Moreno Crotto · Lisa Jakubavicius

🌐 **[Probar Pedalito](https://ecobiciscultura.vercel.app)**  
💻 **[Repositorio](https://github.com/nlobo208/ecobicis_cultura)**

---

## ¿Qué es Pedalito?

La Ciudad de Buenos Aires tiene una oferta cultural distribuida por sus barrios, y EcoBici permite recorrerla de manera accesible y sustentable. Pedalito busca unir esas dos experiencias: descubrir lugares culturales y convertirlos en recorridos posibles en bicicleta.

La propuesta se centra en una experiencia personalizada: en lugar de tener que decidir qué visitar y cómo llegar, la persona puede explorar lugares o generar un recorrido según sus intereses, el punto de partida y el tiempo que tiene.

## Funcionalidades

- **Recorridos personalizados:** propuestas de recorridos culturales generadas con IA, teniendo en cuenta intereses, ubicación y tiempo disponible.
- **Explorar:** descubrimiento de espacios culturales, gastronómicos y puntos de interés dentro de la zona de cobertura.
- **Mapa interactivo:** visualización de lugares, estaciones y recorridos.
- **EcoBici en tiempo real:** disponibilidad de bicicletas y anclajes en estaciones.
- **Recomendaciones:** lugares destacados, más visitados y sugerencias personalizadas.
- **Información de lugares:** fichas con información para conocer cada espacio antes de visitarlo.
- **Pasaporte cultural:** sellos que se suman al visitar lugares y permiten registrar el recorrido cultural.
- **Perfil:** preferencias e información de la experiencia de cada usuario.

## Zona de cobertura

Pedalito trabaja sobre 12 barrios de Buenos Aires, dentro de las comunas **1, 2, 4 y 14**.

La aplicación contempla la zona de cobertura para mostrar los espacios disponibles y facilitar la planificación de recorridos que puedan realizarse combinando cultura y bicicleta.

## Datos y fuentes

El proyecto combina datasets abiertos, información geográfica y fuentes en tiempo real.

| Fuente | Uso dentro de Pedalito |
|---|---|
| Buenos Aires Data — espacios culturales | Lugares de interés cultural |
| Buenos Aires Data — oferta gastronómica | Cafés, bares y espacios para sumar al recorrido |
| Buenos Aires Data — estaciones de bicicletas públicas | Ubicación de estaciones EcoBici |
| Buenos Aires Data — ciclovías | Infraestructura para bicicletas y contexto de movilidad |
| GBFS EcoBici | Disponibilidad actual de bicicletas y anclajes |
| API meteorológica | Contexto del clima para planificar |
| Investigación y revisión de actividades | Actualización de información y agenda cultural |

Los datos geográficos se procesan y organizan para alimentar la experiencia de exploración y planificación.

## Inteligencia artificial

Pedalito utiliza IA para ayudar a construir recorridos culturales a partir del contexto de la persona: ubicación, intereses, tiempo disponible y lugares candidatos.

La integración con el modelo se realiza desde una función backend, evitando exponer las credenciales en el frontend. La respuesta se estructura para que la aplicación pueda interpretar y presentar la propuesta de recorrido.

Además, el proyecto contempla un flujo de investigación periódica de actividades culturales: la IA ayuda a recopilar información y genera una propuesta de actualización que pasa por revisión antes de incorporarse al proyecto.

## EcoBici en tiempo real

La aplicación consulta información pública del sistema EcoBici mediante **GBFS v3.0**, incluyendo el estado de las estaciones, bicicletas disponibles y anclajes libres.

Se utiliza una función backend como intermediaria para consultar y combinar la información de estaciones y disponibilidad, evitando problemas de acceso desde el navegador.

## Tecnologías

- **Diseño y prototipado:** Figma, FigJam
- **Frontend:** HTML, CSS, JavaScript
- **Mapas:** MapLibre y OpenFreeMap
- **Datos:** CSV, Excel, GeoJSON y datasets abiertos
- **Procesamiento:** Python
- **IA:** Groq API
- **Backend / funciones:** Netlify Functions
- **Datos de visitas:** Netlify Blobs
- **Automatización:** GitHub Actions
- **Control de versiones:** Git y GitHub

## Estructura del repositorio

```
├── app/                  # Aplicación web y recursos
│   ├── data/             # Datos utilizados por la aplicación
│   ├── img/              # Imágenes, recursos y sellos
│   └── ...
├── codigo/                # Scripts de procesamiento de datos
├── datasets/              # Datos originales
├── datasets_procesados/   # Datos limpios y cruces
├── netlify/functions/     # Funciones backend
├── prompts/               # Prompts y lógica de IA documentada
├── entregas/              # Documentación y entregas académicas
└── decisiones.md           # Registro de decisiones de diseño
```

## Desarrollo local

Para trabajar con el proyecto localmente:

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/nlobo208/ecobicis_cultura.git
   cd ecobicis_cultura
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Configurar las variables de entorno necesarias para las funciones backend.
4. Ejecutar el entorno local de Netlify:
   ```bash
   npx netlify dev
   ```

Las claves de API deben configurarse como variables de entorno y nunca subirse al repositorio.

## Documentación

- [Decisiones de diseño y evolución del proyecto](decisiones.md)
- [Prompt para la generación de recorridos](prompts/prompt_recorrido_v1.md)
- [Proceso de Figma a código](entregas/entrega_3/figma_a_codigo.md)
- [Diccionario de datasets](datasets/diccionario.md)
- [Flujo de actualización de actividades culturales](datasets/flujo_actividades_mensual.md)

## Enfoque del proyecto

Pedalito no busca ser solamente una guía de lugares. Busca que la bicicleta también funcione como una forma de acceder a la cultura de la ciudad, conectar barrios y descubrir espacios que quizás no estaban en el radar de cada persona.

El proyecto explora cómo los datos abiertos y la inteligencia artificial pueden transformar información urbana en una experiencia útil, situada y personalizada.

---

**Desarrollado en la Universidad de San Andrés · 2026**
