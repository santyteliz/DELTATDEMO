# DeltaT: Fase 2, banco de imágenes y videos

Fecha: 9 de diciembre de 2026

## Resumen

| Qué | Cantidad | Dónde |
|---|---|---|
| Fotos de ambientación | 71 | `/assets/img/stock/[sección]/` |
| Videos de ambientación | 9 | `/assets/video/stock/` |
| Reel para el hero | 1 (versión 1080p de 3,4 MB y versión 540p para móvil) | `/assets/video/stock/hero-reel-*.mp4` |
| Créditos (autor, fuente, licencia) | 80 entradas | [`/assets/img/creditos.md`](assets/img/creditos.md) |
| Hoja visual de fotos | 1 | [`FASE-2-seleccion-fotos.jpg`](FASE-2-seleccion-fotos.jpg) |
| Hoja visual de videos | 1 | [`FASE-2-seleccion-videos.jpg`](FASE-2-seleccion-videos.jpg) |

## Fuentes y licencias

- **Fotos:** Unsplash, solo resultados con licencia libre. Se excluyeron las fotos de Unsplash+ (pagas).
- **Videos:** Pexels. Se excluyeron los videos generados con IA que Pexels mezcla en los resultados.
- No se usó Google Imágenes: la mayoría de esas fotos tienen derechos de autor y la demo la ve un cliente. Unsplash y Pexels permiten uso comercial gratis y la calidad es la misma.
- Se buscaron más de 340 fotos y más de 100 videos. Se eligieron a ojo, con hojas de contacto.

## Criterios aplicados

- Ancho mínimo 2400 px: **todas las fotos miden 2600 px de ancho** (el máster).
- Tonos sobrios, mucha luz de atardecer, contraste alto. Nada de oficinas ni gente sonriendo a cámara.
- Sin caras en primer plano: personas de espaldas, lejos o con casco y máscara de soldar.
- Marcas: se evitaron máquinas con logo grande. Quedan algunas con la marca del fabricante chica (motoniveladora, retroexcavadora): se recortan en el diseño si hace falta.
- Energía: solo ambiente del rubro (equipo de perforación, bombeo, ductos, estepa patagónica). Nada que se lea como "nuestro equipo" ni ligado a una operadora.

## Selección por sección

| Sección | Fotos | Qué hay |
|---|---|---|
| Hero | 5 | Obra aérea al atardecer, excavadoras en silueta, obra aérea con grúa, edificio en obra de noche, grúas al crepúsculo |
| Materiales | 12 | 2 por categoría: áridos, ladrillos, hierros, cementicios, pisos, plomería |
| Construcción | 12 | Obra y estructura, steel framing, vigas, soldadura (3), CCTV (2), mantenimiento |
| Maquinaria | 8 | Excavadora (3), motoniveladora (2), compactador (2), retroexcavadora |
| Naval y fluvial | 11 | Draga refulando, draga con grúa, cascos en dique seco, astillero, puerto, buque en río, muelle entre juncos (tipo Delta), ríos vistos desde el aire |
| Logística | 7 | Camión en ruta, vista aérea, volcador descargando arena, carretón con cargadora, carretón con excavadora, camión en la estepa, camiones en silueta |
| Energía | 9 | Equipo de perforación, bombeo (3), ductos (2), estepa patagónica (2), ruta en la Patagonia |
| Empresa | 7 | Planos, texturas de chapa, hormigón y óxido, cascos |

## Videos

| Video | Uso previsto |
|---|---|
| `hero-reel-1080.mp4` | Fondo del hero: obra → topadora → refulado → camión → perforación, 14,6 s con fundidos, en loop |
| `hero-obra-aerea-atardecer` | Hero / Construcción |
| `hero-topadora-cenital`, `hero-volcador-cenital` | Maquinaria / Materiales (vista cenital, misma serie y mismo color) |
| `maquinaria-excavadora-cielo` | Maquinaria |
| `materiales-excavadora-carga-volcador` | Materiales / Logística |
| `fluvial-refulado-aereo` | Naval y fluvial: muestra el refulado con la cañería flotante |
| `fluvial-draga-rio` | Naval y fluvial: río marrón, parecido al Paraná |
| `logistica-camion-ruta-aereo` | Logística |
| `energia-perforacion-aerea` | Energía: equipo de perforación en paisaje árido |

Cada video tiene una versión web de 8 s a 720p (entre 0,5 y 2,5 MB) y un póster en JPG.

## Formatos generados

Por cada foto:
- `[nombre]-640/1024/1600/2400.webp`
- `[nombre]-640/1024/1600/2400.avif`
- `[nombre].jpg` de respaldo, 1600 px
- `manifest.json` con los anchos y la proporción de cada foto, para armar los `srcset`.

Los másters (2600 px) y los videos originales de 1080p quedan en `_master/`, fuera del repositorio.

## Pendiente para fases siguientes

- Optimizar las fotos reales de proyectos (WebP/AVIF) y recortar la marca de agua "REDMI NOTE 9". Se hace junto con el armado del sitio.
- Los créditos se pueden mostrar en una página `/creditos/` o en el footer. Ninguna de las dos licencias lo exige.
- Cuando el cliente mande fotos y videos propios, reemplazan a estos. Las fotos de stock son ambientación hasta entonces.
