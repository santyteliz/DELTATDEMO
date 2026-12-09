# DeltaT: rediseño del sitio web (demo)

Demo del nuevo sitio de DeltaT (construcción, materiales, maquinaria, naval y fluvial, logística y energía). Se publica en Vercel para mostrarle al cliente la propuesta de diseño e interacción. La versión final con panel de administración se instala después en Hostinger.

## Estado

| Fase | Estado | Entregable |
|---|---|---|
| 1. Extracción del sitio actual | Hecha | [FASE-1-informe.md](FASE-1-informe.md) |
| 2. Banco de imágenes y videos | Hecha | [FASE-2-informe.md](FASE-2-informe.md) |
| 3. Guía visual y home | Hecha | [index.html](index.html) y [guia/index.html](guia/index.html) |
| 4. Sitio completo | Pendiente | |
| 5. Panel de administración | Pendiente (versión Hostinger) | |

## Correr el sitio

```
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/, igual que Vercel
```

Vercel detecta Vite solo: importar el repositorio y publicar, sin variables de entorno.

## Carpetas

- `index.html`: home. `guia/index.html`: guía visual (no se indexa).
- `src/`: estilos (Tailwind 4) y animaciones (GSAP con ScrollTrigger y Flip, Lenis).
- `vite.config.js`: convierte cada `<img-r>` en un `<picture>` con AVIF, WebP y JPG a partir de los `manifest.json`.
- `contenido-original/`: textos del sitio actual, una página por archivo.
- `assets/brand/`: logo vectorizado, favicons e imagen para compartir.
- `assets/img/proyectos/`: fotos reales de los 5 proyectos del cliente. En cada `web/`, versiones optimizadas sin la marca de agua del celular.
- `assets/img/clientes-logos/`: logos de clientes publicados en el sitio actual.
- `assets/img/stock/`: fotos de ambientación (Unsplash) en WebP, AVIF y JPG.
- `assets/video/stock/`: videos de ambientación (Pexels) y el reel del hero.
- `assets/img/creditos.md`: autor, fuente y licencia de cada foto y video.

La carpeta `assets/` se publica tal cual en la raíz del sitio (`/img`, `/video`, `/brand`). Los originales pesados (`_source/`) no se versionan: quedan en la máquina local.
