# Portada del perfil de GitHub

Fecha: 2026-12-10 · Estado: pendiente de aprobación

## Intención

Que un desarrollador que entre en `github.com/ibaidoronoz` vea los proyectos de Ibai y pueda
abrir cualquiera de los destacados. Casi todos los repositorios son privados, así que la
portada es el escaparate y las fichas del portfolio son el destino.

Referencia: <https://github.com/Sophist-UK> (presentación, en qué anda, tecnologías), con un
acabado mucho más visual y sin la sección de donaciones.

## Objetivos

- Banner animado con aspecto de consola.
- Una tarjeta pinchable por proyecto destacado.
- Franja de tecnologías y enlaces al portfolio y a LinkedIn.
- Mismo estilo visual que el portfolio.
- Que las imágenes se actualicen solas cuando cambia el portfolio.

## Fuera de alcance

- Trofeos, contadores de visitas, estadísticas de GitHub o servicios de terceros (los de la
  referencia están caídos: 402 y 503).
- Donaciones, "busco ayuda con…", email o teléfono.
- Versión en español.
- Publicación automática en el repo del perfil con tokens.

## Anti-objetivos

- Que haya que esperar a la animación para llegar a los proyectos.
- Que una imagen se quede en blanco o ilegible si no hay animación.
- Una portada que diga cosas distintas que el portfolio.

## Restricciones

Las de `AGENTS.md`: coste cero, solo estático, sin CDN ni fuentes externas, sin datos
privados, proyectos excluidos fuera, textos en inglés y sin afirmaciones que no salgan de los
datos del repo.

Las de un README de GitHub:

- No admite CSS ni JavaScript propios; lo visual va dentro de imágenes SVG.
- Un SVG mostrado como imagen no puede cargar recursos externos: los logos van incrustados en
  base64 y las fuentes son las del sistema de quien mira.
- Cada imagen admite un solo enlace.

## Enfoques

| Enfoque | A favor | En contra |
|---|---|---|
| **A. Escaparate de tarjetas** | Cada proyecto es un enlace | Más trabajo |
| B. Consola viva (una sola imagen) | Muy llamativa | Un solo enlace; hay que esperar para ver |
| C. Índice por áreas en Markdown | Ligero, caben todos | Genérico |

**Elegido: A, con el banner de consola de B** (decisión de Ibai).

Entrega de las imágenes (decisión de Claude):

- **Elegido:** las genera el build del portfolio y las sirve GitHub Pages en
  `https://ibaidoronoz.github.io/profile/`. Cada despliegue las actualiza y no hace falta
  ningún paso manual ni dependencia nueva.
- Descartado: generarlas y copiarlas al repo del perfil. Evita depender de Pages, pero obliga
  a un paso manual en cada cambio.

## Diseño

```
┌──────────────────────────────────────────────┐
│ ● ● ●  ibai@oronoz                           │
│ $ whoami      Ibai Díez Oronoz · rol · foco  │  banner.svg → portfolio
│ $ cat focus   frase principal                │
│ $ cat now     en qué anda                    │
│ $ ls products nombres de los destacados▌     │
└──────────────────────────────────────────────┘
┌──────────────────────┐┌──────────────────────┐
│ logo  Kizuna  estado ││ logo  Crypto Market  │  projects/<id>.svg
│ frase de una línea   ││ frase                │  → /projects/<id>
│ stack                ││ stack                │
└──────────────────────┘└──────────────────────┘
            … 2 columnas, un destacado por tarjeta …
┌──────────────────────────────────────────────┐
│ tecnologías por grupos                       │  stack.svg
└──────────────────────────────────────────────┘
        All projects → · Portfolio · LinkedIn
```

### Datos

- Banner: `src/data/site.ts` en inglés (`name`, `role`, `focus`, `tagline`, y las ramas de
  `now` para «en qué anda») y los nombres de los destacados.
- Tarjetas: proyectos con `tier: featured`, ordenados por `order` (hoy 8): `name`, `logo`,
  `accent`, `status` (rótulo de
  `ui.ts`), `oneLiner` y las cuatro primeras entradas de `stack`.
- Franja: `stackGroups` de `site.ts`.
- La portada no lleva textos escritos a mano salvo las órdenes de la consola y los rótulos
  de los enlaces.

### Estilo

- Un solo diseño oscuro, con fondo propio, que se ve bien en el tema claro y oscuro de GitHub.
- Degradado de marca del portfolio (azul, violeta, rosa) y el `accent` de cada proyecto.
- El banner escribe una vez en pocos segundos y deja el cursor parpadeando. Con
  `prefers-reduced-motion` aparece ya escrito y quieto.
- Las tarjetas son estáticas, con un brillo del color del proyecto.
- Las tecnologías van como chips de texto, sin logos de terceros.
- Los textos deben caber con las fuentes de reserva de Windows, macOS y Linux: margen holgado
  y corte con puntos suspensivos.

### Piezas

- `src/lib/profile.ts`: funciones que devuelven cada SVG y el Markdown.
- `src/pages/profile/`: endpoints estáticos para `banner.svg`, `stack.svg`,
  `projects/[id].svg` y `README.md`, siguiendo el patrón de `src/pages/og/`.
- Repo público nuevo `ibaidoronoz/ibaidoronoz` con el `README.md` generado. El README solo
  apunta a las imágenes de Pages; hay que volver a copiarlo solo si cambia qué proyectos son
  destacados.
- Las tarjetas van a dos columnas (`width="49%"`). «All projects» lleva a `/work`.
- Los logos se reducen con `sharp` antes de incrustarlos, para que cada SVG pese poco.
- Cada imagen lleva texto alternativo con el nombre y la frase del proyecto.
- Una nota corta en `docs/content-model.md` sobre de dónde sale la portada.

## Verificación

- `npm run verify` limpio.
- Revisar en el navegador cada SVG y una vista previa del README, a ancho de escritorio y de
  móvil, con y sin movimiento reducido.
- Tras publicar, abrir el perfil real y comprobar imágenes y enlaces.

## Orden de publicación

1. Prototipo local y visto bueno de Ibai sobre el aspecto.
2. PR de `development` a `main` y despliegue, para que existan las URLs.
3. Crear el repo del perfil y subir el README.

Los pasos 2 y 3 se hacen solo con permiso explícito.
