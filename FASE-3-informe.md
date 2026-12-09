# Fase 3: guía visual y home

Entregables:
- Home navegable: `/` ([index.html](index.html)).
- Guía visual: `/guia/` ([guia/index.html](guia/index.html)). No se indexa en buscadores.

## Idea de diseño

**Industrial y preciso, con el delta como firma.** Todo sale de lo que DeltaT ya tiene: el triángulo rojo del logo, el grafito de la "t" y el material de obra.

- **Apertura del hero.** La imagen se abre desde el triángulo del logo hasta cubrir la pantalla. Es el único momento grande de animación automática.
- **Fotos de proyectos.** Aparecen subiendo desde la base, como un triángulo que se completa.
- **Resto del movimiento.** Responde a lo que hace el usuario: abrir una unidad, filtrar proyectos o abrir la galería.

## Tokens

| Nombre | Valor | Uso |
|---|---|---|
| Carbón | `#141312` | Fondo principal |
| Grafito | `#373435` | Color de la "t" del logo, superficies |
| Hormigón | `#E6E4E0` | Secciones claras |
| Cal | `#F6F5F2` | Texto sobre oscuro |
| Delta | `#EE3537` | Rojo del logo: gráficos y títulos grandes sobre carbón (contraste 4,6:1) |
| Acción | `#D42A2D` | Botones con texto blanco (5:1, cumple WCAG AA) |

- **Tipografía:** Archivo Variable, licencia SIL OFL, servida desde el propio sitio.
  - Títulos: ancho 62, peso 800, en mayúsculas.
  - Texto: ancho 100, 17 px.
- **Bordes:** 2 px, sin sombras.
- **Curva de animación:** `power3.out`.

## Secciones de la home

1. **Header.**
   - Menú grande de unidades con foto.
   - Acceso de urgencias a DeltaT Express.
   - Botón "Pedir cotización".
   - Se oculta al bajar y vuelve al subir.
2. **Hero.**
   - Video de 14 s: 1080p en desktop y 540p en celular.
   - El video se carga recién después de la foto.
   - No se carga si el usuario tiene activado el ahorro de datos.
3. **Cinta de áreas.** Avanza sola y acelera en la dirección del scroll.
4. **Seis unidades en acordeón horizontal.** Al pasar el mouse, la unidad se abre y arranca su video. En celular, las unidades se ven como tarjetas.
5. **Por qué DeltaT.** Cuatro diferenciales, sin cifras inventadas.
6. **Áreas nuevas: Logística y Energía.** Llevan la etiqueta "Nuevo" y los datos pendientes marcados.
7. **DeltaT Express.** Banda roja con botón de WhatsApp.
8. **Proyectos.**
   - Los 5 proyectos reales.
   - Filtros por rubro con transición Flip.
   - Galería con teclado, deslizamiento en celular y miniaturas.
9. **Clientes.** Los 9 logos del sitio actual, en una cinta. Falta la autorización de cada cliente.
10. **Contacto.**
    - El formulario valida los datos pero es una demo: no envía.
    - Elegir una unidad en cualquier botón la deja preseleccionada en el formulario.
11. **Footer.** Lleva la marca grande y los créditos de las fotos.
12. **WhatsApp.** Burbuja flotante animada abajo a la derecha, en celular y desktop.

## Reglas de contenido aplicadas

- No hay cifras, años, flota ni certificaciones inventadas. El bloque de cifras está armado pero queda oculto hasta tener datos confirmados.
- Las fotos de stock son solo de ambientación. Las obras reales llevan sus fotos propias, sin la marca de agua del celular.
- Energía no nombra operadoras.
- Los datos pendientes se ven en rojo punteado como `[CONFIRMAR: ...]`:
  - dirección;
  - horario de Express;
  - camiones y zonas de Logística;
  - servicios de Energía;
  - si se destaca el rubro ferroviario.
- El número de WhatsApp (+54 9 11 3525-1256) está confirmado y los logos de clientes se muestran con el visto bueno del cliente.

## Entrada y WhatsApp

- Entrada: el triángulo del logo se dibuja y se rellena de rojo, la "t" sube, y el logo vuela hasta el header mientras el fondo oscuro se levanta y aparece el hero.
- Solo se animan transformaciones y opacidad. La medición de la página se hace antes de que empiece el movimiento y el video se carga cuando la entrada termina.
- Burbuja de WhatsApp fija abajo a la derecha. Entra girando, tiene dos ondas suaves, a los pocos segundos muestra "escribiendo…" y un mensaje con aviso rojo, y cada tanto se sacude. Se oculta con el menú del celular y la galería abiertos.

## Calidad

- Accesibilidad:
  - foco visible;
  - salto al contenido;
  - menús y galería con Escape y flechas;
  - el foco queda dentro de la galería mientras está abierta.
- Con "reducir movimiento" activado, no hay animaciones ni video.
- Se revisó en 1440 px y en 375 px, sin scroll horizontal ni errores en consola.
- Build: JavaScript de 37 KB comprimido (GSAP más el código propio) y CSS de 9 KB comprimido.

## Pendiente para la Fase 4

- Páginas internas de cada unidad, de cada proyecto, Empresa y Contacto.
- Redirecciones 301 desde las URLs del sitio actual.
- Envío real del formulario.
