# DeltaT: Fase 1, extracción del sitio actual

Fecha: 9 de diciembre de 2026
Fuente: https://www.deltat.com.ar/ (SITE123)

## 1. Qué se extrajo

| Qué | Dónde quedó | Cantidad |
|---|---|---|
| HTML original de cada página (respaldo) | `/_raw/*.html` | 28 páginas |
| Textos completos en Markdown, una página por archivo | `/contenido-original/*.md` | 28 archivos |
| Mapa de imágenes por página | `/contenido-original/_imagenes-por-pagina.json` | 1 |
| Logo original (PNG) | `/assets/brand/original/` | 2 versiones |
| Logo vectorizado (SVG) | `/assets/brand/svg/` | 3 versiones |
| Favicons | `/assets/brand/favicon/` | 16, 32, 180, 192, 512 px + `.ico` + `.svg` |
| Imagen Open Graph 1200×630 (provisoria) | `/assets/brand/og/` | 1 |
| Fotos reales de proyectos | `/assets/img/proyectos/[proyecto]/` | 34 (29 fotos + 5 collages) |
| Otras imágenes que parecen propias | `/assets/img/cliente-otras/` | 4 |
| Logos de clientes | `/assets/img/clientes-logos/` | 9 |
| Imágenes descartadas | `/assets/img/descartadas/` | 12 |

Páginas recorridas: inicio, Materiales y sus 6 categorías, Construcción y sus 6 servicios, Servicios especiales y sus 3 subpáginas, Conocé más (proyectos) y los 5 proyectos, Nosotros, Nuestros clientes y Contacto.

Nota: las fichas de proyecto no cuelgan de `/conoce-mas-1/` como dice el prompt, sino de `/conoce-mas-1-1/[slug]`. Hay que sumar esas 5 URLs a las redirecciones 301 (ver punto 6).

## 2. Logo y paleta

- El logo es solo un isotipo: una "Δ" roja caligráfica y una "t" en grafito. No tiene logotipo con la palabra "DeltaT".
- El PNG más grande que sirve SITE123 mide **278×258 px**. Los tamaños "800" y "2000" devuelven el mismo archivo. Es baja calidad para web actual, así que se vectorizó.
- El SVG se trazó desde el PNG, sin redibujar formas. Se comparó contra el original y coincide. Versiones:
  - `deltat-isotipo-claro.svg`: Δ roja + t grafito, para fondo claro.
  - `deltat-isotipo-oscuro.svg`: Δ roja + t blanca, para fondo oscuro.
  - `deltat-isotipo-mono-blanco.svg`: todo blanco, para fotos o fondos de color.
- `[CONFIRMAR: ¿el cliente tiene el logo original en vector (AI, PDF, SVG, EPS)?]` Si lo tiene, reemplaza al trazado.
- `[CONFIRMAR: ¿usan alguna versión con la palabra "DeltaT" al lado del isotipo?]` Las camionetas de la empresa (se ven en el GIF del sitio actual) llevan el isotipo con texto debajo.

**Paleta exacta del logo** (medida por píxel sobre el PNG):

| Uso | HEX |
|---|---|
| Rojo de marca (la Δ) | `#EE3537` |
| Grafito de marca (la t) | `#373435` |

El logo **sí tiene color de acento**: el rojo `#EE3537`. Se usa como acento del sitio. Las alternativas amarillo seguridad o naranja industrial del prompt ya no hacen falta. Si igual se quieren ver, se muestran en la guía visual de la Fase 3.

La imagen Open Graph es provisoria: usa Arial porque la tipografía del sitio se define en la Fase 3.

## 3. Fotos: clasificación

### Fotos reales de proyectos (se conservan)

| Proyecto | Carpeta | Fotos | Tamaño |
|---|---|---|---|
| Construcción de pasarelas (viaducto de estación Once) | `construccion-pasarelas-viaducto-once` | 5 + collage | 1196×1600 / 1600×1196 |
| Reparación y mantenimiento de barco arenero | `reparacion-barco-arenero` | 6 + recorte + collage | 1196×1600 / 1600×1196 |
| Refugio en estación apeadero (Marcos Paz) | `refugio-estacion-marcos-paz` | 5 + collage | hasta 1600×1200 |
| Restauración de bateadora Plasser & Theurer | `restauracion-bateadora-plasser-theurer` | 9 + collage | 1600×1196 y 1600×721 |
| Restauración de perfiladora Plasser & Theurer | `restauracion-perfiladora-plasser-theurer` | 4 + collage | 1600×721 |

Observaciones:
- Son fotos de celular (Redmi Note 9). Casi todas tienen la **marca de agua de la cámara** abajo a la izquierda ("REDMI NOTE 9 · AI QUAD CAMERA"). Se recorta en la Fase 4 al generar las versiones web.
- El lado mayor es 1600 px. Alcanza para tarjetas y galería. Para un hero a pantalla completa (2400 px) se quedan cortas. No se aplicó upscaling todavía: se hace en la Fase 2 junto con la optimización, y solo si el cliente no tiene originales. `[CONFIRMAR: ¿el cliente tiene las fotos originales en alta?]`
- Los "collages" son portadas armadas en SITE123. Se guardan como referencia, no para el sitio nuevo.
- En las fotos ferroviarias se ven los logos "C&E" y "PH" pintados en las máquinas. Son clientes reales del trabajo. Se pueden mostrar solo si el cliente lo autoriza.

### Otras imágenes que parecen propias

| Archivo | Qué es | Estado |
|---|---|---|
| `fluvial-barcaza-con-excavadora-en-rio.jpg` | Barcaza con excavadora en río (tarjeta Servicios fluviales). 894×765 | Parece propia `[CONFIRMAR]` |
| `materiales-acopio-ladrillos-pallets.png` | Acopio de pallets de ladrillos con pala cargadora. 553×365, con marca del fabricante en el film | Dudosa `[CONFIRMAR]` |
| `hero-animado-unidades-sitio-actual.gif` | GIF del hero actual: 111 cuadros, 13,6 MB, 1694×770 | Solo referencia |
| `nosotros-placa-unidades-sitio-actual.png` | Placa vertical de "Nosotros" con las 5 unidades | Solo referencia |

El GIF y la placa incluyen fotos que sí parecen propias (camionetas Renault con el logo de DeltaT en obra, un depósito de materiales, un casco en astillero). Están muy procesadas y en baja calidad. **Conviene pedir los videos o fotos originales**: serían ideales para el hero.

### Logos de clientes (sección "Nuestros clientes" del sitio actual)

El prompt dice que la sección Clientes se oculta si no hay logos. **El sitio actual ya tiene 9 logos publicados**:

Grupo Riccitelli (RSA), Valsur, Laboratorios DDM, Arenera Arroyo S.A., PH Ingeniería, RedFox, YPF, C&E, Federal-Mogul Motorparts.

- Son PNG chicos (entre 66 y 1048 px de alto). Para el carrusel conviene conseguir versiones vectoriales o de alta en las webs oficiales de cada marca, con autorización.
- `[CONFIRMAR: ¿todos estos clientes autorizan mostrar su logo?]` Atención con **YPF**: la regla de Energía del prompt pide no presentar operadoras como proyectos propios. Se puede mostrar como cliente si está autorizado, pero no asociado a Vaca Muerta ni a ningún proyecto sin confirmación.

### Descartadas (se reemplazan en la Fase 2)

- 7 fotos del **banco de imágenes de SITE123** (estructura de acero, soldador, casa con andamios, cámaras CCTV, técnico con herramientas, mallas de hierro, pala cargadora). No se pueden reutilizar fuera de SITE123.
- 5 imágenes genéricas de baja calidad: pala cargadora 450×300, bolsas de cemento con marcas de terceros, colocación de cerámicos 768×512, caños de PVC 260×255, membrana con soplete 371×240.

El inventario completo, archivo por archivo, está en el anexo al final.

## 4. Datos de contacto detectados

| Dato | Valor en el sitio actual | Observación |
|---|---|---|
| Ubicación | Tigre, Provincia de Buenos Aires, Argentina | Sin calle ni número `[CONFIRMAR: dirección completa o si no se publica]` |
| WhatsApp | `wa.me/541535251256`, mostrado como "+54-1535251256" | **Mal armado**. Formato correcto para celular AMBA: `wa.me/5491135251256` `[CONFIRMAR]` |
| Email | dtconstrucciones.adm@gmail.com | Recomendado: casillas con dominio propio en Hostinger (ventas@, contacto@, logistica@deltat.com.ar) |
| Horario | Lunes a viernes de 8 a 17 hs | |
| Instagram | https://www.instagram.com/deltatconstrucciones/ | **Encontrado** en Nosotros. Se usa sin el parámetro `igshid` `[CONFIRMAR que sigue activo]` |
| Otras redes | No hay | `[CONFIRMAR: LinkedIn, Facebook]` |

## 5. Hallazgos de contenido

Datos que **no estaban en el prompt** y salen del sitio actual:

1. **Ubicación de dos proyectos:** las pasarelas son para "protección de proyecciones en viaducto de estación Once". El refugio es en la "estación apeadero, Marcos Paz".
2. **Alcance de cada proyecto:**
   - Barco arenero: reparación de casco, soldadura, servicio a motores y sala de máquinas.
   - Bateadora: desarme, arenado, pintura y armado.
   - Perfiladora: desarme, arenado, acondicionamiento y pintura.
3. **Fecha:** los 5 proyectos dicen 27/04/2023. Parece la fecha de carga en SITE123, no la de ejecución `[CONFIRMAR]`.
4. **Soldadura SMAW, MIG y TIG:** el GIF del hero suma SMAW (electrodo) a lo que dicen los textos.
5. **DeltaT Express:** el GIF dice "Mantenimiento a empresas y particulares". El prompt solo habla de empresas.
6. **Materiales:** el GIF dice "Distribuidor de materiales de construcción". Áridos incluye también **tierra**, además de arena y piedra partida. Plomería detalla tipos de caño (incluye epoxi para gas e industria).
7. **Logística de entrega ya mencionada:** Áridos habla de "logística terrestre y fluvial" con entrega en corralón u obra. Hierros y mallas habla de entrega en obra. Esto sirve de base para la unidad Logística.

Afirmaciones del sitio actual que **no conviene repetir sin confirmar** (regla 1 del prompt: no inventar cifras ni trayectoria):

| Texto actual | Página | Acción |
|---|---|---|
| "Con décadas de experiencia en la industria naval" | Servicios navales | `[CONFIRMAR: años reales]` |
| "Con años de experiencia y un equipo altamente capacitado" | Servicios fluviales | `[CONFIRMAR]` |
| "Con una flota moderna" / "Nuestra flota está bien mantenida" | Maquinaria vial | `[CONFIRMAR: equipos propios o alquilados a terceros, cantidad]` |
| "Tecnología de vanguardia" | Seguridad y control | Se reescribe sin el superlativo |
| "Garantizamos un suministro constante… en todo momento" | Áridos | Se reescribe sin garantía absoluta |
| "Entrega a tiempo… satisfacción total" | Construcción y refacciones | Se reescribe como compromiso, no como garantía |
| "Posicionándonos en el mercado de Buenos Aires y sus alrededores" | Nosotros | Se mantiene como zona de trabajo `[CONFIRMAR: cobertura]` |

Errores del sitio actual (se corrigen en el nuevo):
- Ortografía: "Construción", "Desasrrollo", "frabricacion", "Plomeria", "Carpinteria", "Herreria", "Hidrovia".
- La página Construcción tiene la meta description de Materiales.
- Se mezclan "vos" y "usted" según la página. El sitio nuevo usa voseo `[CONFIRMAR]`.
- El footer dice "Con la tecnología de SITE123 – Páginas Web Gratis".

## 6. Redirecciones: URLs extra

Hay que sumar a la tabla de `.htaccess`:

| URL actual | URL nueva |
|---|---|
| /conoce-mas-1-1/construcci%C3%B3n-de-pasarelas | /proyectos/pasarelas-viaducto-once/ |
| /conoce-mas-1-1/reparaci%C3%B3n-y-mantenimiento-barco-arenero | /proyectos/reparacion-barco-arenero/ |
| /conoce-mas-1-1/construcci%C3%B3n-refugio-estaci%C3%B3n-de-trenes | /proyectos/refugio-estacion-marcos-paz/ |
| /conoce-mas-1-1/restauraci%C3%B3n-de-bateadora-plasser-theurer-al-servicio-de-ph-ingenier%C3%8Da | /proyectos/restauracion-bateadora-plasser-theurer/ |
| /conoce-mas-1-1/restauraci%C3%B3n-de-perfiladora-plasser-theurer-al-servicio-de-ph-ingenier%C3%8Da | /proyectos/restauracion-perfiladora-plasser-theurer/ |

## 7. Qué falta (para pedirle al cliente)

Prioridad alta (bloquea diseño o publicación):
- [ ] Logo original en vector. ¿Hay versión con la palabra "DeltaT"?
- [ ] WhatsApp correcto (¿5491135251256?), teléfonos fijos, dirección o decisión de no publicarla.
- [ ] Videos y fotos propias en alta: las del GIF actual (camionetas, depósito, astillero, obra), maquinaria, camiones, embarcaciones. Sirven para el hero.
- [ ] Autorización de los 9 clientes para mostrar su logo (especialmente YPF y PH Ingeniería).
- [ ] Si se muestra el rubro ferroviario y si se puede nombrar a PH Ingeniería y C&E.
- [ ] Horario real de urgencias de DeltaT Express (¿24/7?).

Prioridad media:
- [ ] Historia, año de inicio, cifras reales (para la sección de contadores; sin datos se oculta).
- [ ] Años reales de experiencia naval y fluvial (hoy dice "décadas").
- [ ] Maquinaria: ¿equipos propios? Lista de equipos.
- [ ] Logística: tipos de camión, capacidades, zonas.
- [ ] Energía: servicios, localidades, si son trabajos hechos o en desarrollo, habilitaciones.
- [ ] Detalle de cada proyecto: fecha real, alcance, duración, desafío y solución.
- [ ] Fotos originales en alta de los 5 proyectos, sin marca de agua.
- [ ] Emails por área con dominio propio.
- [ ] Otras redes (LinkedIn, Facebook) y confirmar Instagram.
- [ ] Voseo o usted.

## 8. Próximo paso: Fase 2 (banco de imágenes)

Para buscar y descargar fotos y videos de Unsplash, Pexels y Pixabay con autor y licencia registrados, lo más prolijo es usar sus APIs. Cada una pide una clave gratuita:
- Pexels: https://www.pexels.com/api/
- Unsplash: https://unsplash.com/developers
- Pixabay: https://pixabay.com/api/docs/

Sin claves se puede hacer igual por búsqueda web, pero es más lento y hay que cargar los créditos a mano.

---

## Anexo: inventario de imágenes

| Archivo nuevo (en /assets/img/) | Archivo original en SITE123 | Clase | Nota |
|---|---|---|---|
| `proyectos/construccion-pasarelas-viaducto-once/construccion-pasarelas-viaducto-once-portada-collage.jpg` | `644abc6d2c463.jpg` | real-proyecto | Collage armado en SITE123; no usar como foto principal |
| `proyectos/construccion-pasarelas-viaducto-once/construccion-pasarelas-viaducto-once-01.jpg` | `644abd7ec7575.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/construccion-pasarelas-viaducto-once/construccion-pasarelas-viaducto-once-02.jpg` | `644abd7f1cfd1.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/construccion-pasarelas-viaducto-once/construccion-pasarelas-viaducto-once-03.jpg` | `644abd80910b6.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/construccion-pasarelas-viaducto-once/construccion-pasarelas-viaducto-once-04.jpg` | `644abd8024eda.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/construccion-pasarelas-viaducto-once/construccion-pasarelas-viaducto-once-05.jpg` | `644abd7f4f8d3.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/reparacion-barco-arenero/reparacion-barco-arenero-portada-collage.jpg` | `644ac16266e30.jpg` | real-proyecto | Collage armado en SITE123; no usar como foto principal |
| `proyectos/reparacion-barco-arenero/reparacion-barco-arenero-01.jpg` | `644ac0fc22620.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/reparacion-barco-arenero/reparacion-barco-arenero-02.jpg` | `644ac0fd637af.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/reparacion-barco-arenero/reparacion-barco-arenero-03.jpg` | `644ac0fc79a98.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/reparacion-barco-arenero/reparacion-barco-arenero-04.jpg` | `644ac0fd261e3.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/reparacion-barco-arenero/reparacion-barco-arenero-05.jpg` | `644ac0fc49603.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/reparacion-barco-arenero/reparacion-barco-arenero-06.jpg` | `644ac0fc0b772.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/reparacion-barco-arenero/reparacion-barco-arenero-casco-recorte.jpg` | `662f8b192367d_filter_662f8b2e03748.jpg` | real-proyecto | Recorte con filtro usado en la tarjeta de Servicios Navales |
| `proyectos/refugio-estacion-marcos-paz/refugio-estacion-marcos-paz-portada-collage.jpg` | `644ac178bfbbf.jpg` | real-proyecto | Collage armado en SITE123; no usar como foto principal |
| `proyectos/refugio-estacion-marcos-paz/refugio-estacion-marcos-paz-01.jpg` | `644ac2b9a280f.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/refugio-estacion-marcos-paz/refugio-estacion-marcos-paz-02.jpg` | `644ac2b968122.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/refugio-estacion-marcos-paz/refugio-estacion-marcos-paz-03.jpg` | `644ac2ba75069.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/refugio-estacion-marcos-paz/refugio-estacion-marcos-paz-04.jpg` | `644ac2b9caa9a.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/refugio-estacion-marcos-paz/refugio-estacion-marcos-paz-05.jpg` | `644ac2b98919d.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-portada-collage.jpg` | `644ac35ade2d8.jpg` | real-proyecto | Collage armado en SITE123; no usar como foto principal |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-01.jpg` | `644ac439430ba.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-02.jpg` | `644ac439f1fee.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-03.jpg` | `644ac43a2e078.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-04.jpg` | `644ac43a93ba2.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-05.jpg` | `644ac43a5516b.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-06.jpg` | `644ac4391c164.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-07.jpg` | `644ac43b03175.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-08.jpg` | `644ac4390c636.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-bateadora-plasser-theurer/restauracion-bateadora-plasser-theurer-09.jpg` | `644ac438112f0.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-perfiladora-plasser-theurer/restauracion-perfiladora-plasser-theurer-portada-collage.jpg` | `644ac9b499667.jpg` | real-proyecto | Collage armado en SITE123; no usar como foto principal |
| `proyectos/restauracion-perfiladora-plasser-theurer/restauracion-perfiladora-plasser-theurer-01.jpg` | `644ac9c15c73f.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-perfiladora-plasser-theurer/restauracion-perfiladora-plasser-theurer-02.jpg` | `644ac9c180dec.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-perfiladora-plasser-theurer/restauracion-perfiladora-plasser-theurer-03.jpg` | `644ac9c16abbe.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `proyectos/restauracion-perfiladora-plasser-theurer/restauracion-perfiladora-plasser-theurer-04.jpg` | `644ac9c176973.jpg` | real-proyecto | Foto de celular (Redmi Note 9) con marca de agua de cámara abajo a la izquierda |
| `cliente-otras/fluvial-barcaza-con-excavadora-en-rio.jpg` | `6634dd23699fb_filter_6634dd394ecf0.jpg` | probable-propia | Usada en la tarjeta Servicios Fluviales. Parece propia [CONFIRMAR]. 894x765, con filtro |
| `cliente-otras/materiales-acopio-ladrillos-pallets.png` | `66212eb384ca1.png` | dudosa | Usada en Ladrillos y bloques. Marca del fabricante visible en el film [CONFIRMAR si es propia] |
| `cliente-otras/hero-animado-unidades-sitio-actual.gif` | `66508a37e1ca9.gif` | referencia | GIF del hero actual (111 cuadros, 13,6 MB). Incluye fotos propias: camionetas con logo DeltaT. Pedir video/fotos originales |
| `cliente-otras/nosotros-placa-unidades-sitio-actual.png` | `6635231ad9dd2.png` | referencia | Placa de Nosotros. Incluye fotos propias (camionetas con logo). Menciona soldadura SMAW, MIG y TIG en el GIF |
| `clientes-logos/grupo-riccitelli-rsa.png` | `643eb330bf4f6.png` | logo-cliente | 225x225, fondo oscuro |
| `clientes-logos/valsur.png` | `643eb37c14d33.png` | logo-cliente | 324x156 |
| `clientes-logos/laboratorios-ddm.jpg` | `643eb38cef82b.jpg` | logo-cliente | 222x227, JPG con fondo blanco |
| `clientes-logos/arenera-arroyo-sa.png` | `filter_nobg_643eb4a2166a6.png` | logo-cliente | 369x91, sin fondo |
| `clientes-logos/ph-ingenieria.png` | `filter_nobg_643ec0432a545.png` | logo-cliente | 1048x1023, sin fondo |
| `clientes-logos/redfox.png` | `filter_nobg_644146b747d78.png` | logo-cliente | 494x149, sin fondo |
| `clientes-logos/ypf.png` | `filter_nobg_646e75ffa23e1.png` | logo-cliente | 452x111, sin fondo. Marca registrada de tercero: pedir autorización |
| `clientes-logos/c-y-e.png` | `filter_nobg_646e7618531d5.jpg` | logo-cliente | 1630x377, sin fondo |
| `clientes-logos/federal-mogul-motorparts.png` | `filter_nobg_646e769ca97f6.png` | logo-cliente | 600x66, sin fondo |
| `descartadas/site123-stock-estructura-acero-atardecer.jpg` | `5cde40d14d74b.jpg` | descartada | Banco de imágenes de SITE123 (Steel Framing) |
| `descartadas/site123-stock-soldador.jpg` | `5cde40e9258fe.jpg` | descartada | Banco de imágenes de SITE123 (Herrería y soldadura) |
| `descartadas/site123-stock-casa-con-andamios.jpg` | `5ef639be8ea66.jpg` | descartada | Banco de imágenes de SITE123 (Construcción y refacciones) |
| `descartadas/site123-stock-camaras-cctv.jpg` | `5f05b57cc41f9.jpg` | descartada | Banco de imágenes de SITE123 (Seguridad y control) |
| `descartadas/site123-stock-tecnico-herramientas.jpg` | `5f2184e076e2b.jpg` | descartada | Banco de imágenes de SITE123 (Mantenimiento preventivo) |
| `descartadas/site123-stock-mallas-hierro.jpg` | `6017b80e5ee02.jpg` | descartada | Banco de imágenes de SITE123 (Hierros y mallas) |
| `descartadas/site123-stock-pala-cargadora.jpg` | `63760fae237f5.jpg` | descartada | Banco de imágenes de SITE123 (Maquinaria vial) |
| `descartadas/generica-pala-cargadora-acopio.jpg` | `66211e4509f7d.jpg` | descartada | 450x300, genérica (Áridos) |
| `descartadas/generica-bolsas-cemento-marcas.jpg` | `66212749670a2_filter_6621276c8dc32.jpg` | descartada | Marcas de terceros visibles (Cementicios) |
| `descartadas/generica-colocacion-ceramicos.jpg` | `662816bf362b3.jpg` | descartada | 768x512, genérica (Pisos y revestimientos) |
| `descartadas/generica-canos-pvc.png` | `66508b6d90b43.png` | descartada | 260x255, genérica (Plomería y sanitarios) |
| `descartadas/generica-membrana-soplete.jpg` | `66508c378d3e9_filter_66508dc2c41b3.jpg` | descartada | 371x240, genérica (DeltaT Express) |
