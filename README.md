# Diciembre en Ai Labs

Calendario navideño de los talleres y eventos de IA de [Ai Labs](https://www.ailabs.sv/) en San Salvador, diciembre 2026.

Es una página estática: no necesita instalar nada ni compilar.

## Verla en tu compu

Abrí `index.html` en el navegador, o levantá un servidor local:

```bash
npx serve .
```

## Editar los eventos

Todo está en [`events.js`](events.js). Cada evento tiene:

| Campo | Qué es |
|---|---|
| `day` | Día de diciembre (1–31) |
| `start`, `end` | Hora en formato 24 h, por ejemplo `"18:30"` |
| `track` | `builders`, `equipos` o `comunidad` (define el color) |
| `format` | Tipo de evento: Lab, Hackathon, Build Night… |
| `title`, `place`, `desc` | Título, lugar y descripción |
| `confirmed` | `true` cuando la fecha ya es oficial. Quita el "por confirmar" |
| `url` | Enlace de Luma. El botón de la ficha lleva ahí |

## Archivos

- `index.html`: estructura de la página
- `styles.css`: estilos
- `events.js`: datos de los eventos
- `main.js`: recorrido de Santa, árbol de puntos, nieve, ficha de evento, descarga `.ics` y música

## Música

Jingle Bells (dominio público), generada en el navegador con Web Audio. Los navegadores no permiten sonido hasta que la persona interactúa, así que arranca con el primer clic, toque o tecla.

## Publicar

Al ser estática, funciona en Vercel, Netlify o GitHub Pages sin configuración.
