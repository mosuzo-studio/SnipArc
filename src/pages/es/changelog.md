---
title: "Notas de la versión"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Ver la página de descargas](/es/download)

## v8.4.6

- **More arrows** ofrece los mismos controles en capturas, imágenes fijadas y el editor de imágenes integrado. Al abrir el panel desde un estilo predefinido, se selecciona un arco cónico. El panel conserva los ajustes de inicio, trazo y final al volver a abrirlo.
- Fija la captura al escritorio después de dibujar una flecha y pulsa la **barra espaciadora** para seguir editándola. Al modificar o borrar la flecha, ya no quedan rastros del trazo anterior.
- Los atajos de **Deshacer** y **Rehacer** siguen funcionando después de hacer clic en el panel de estilo de una imagen fijada. Con la herramienta de flecha activa, puedes editar la flecha en cuanto la recuperas con Rehacer.
- **Escritorio remoto.** En Windows, macOS y Linux (X11), si el puntero se vuelve totalmente transparente al capturar o anotar, SnipArc muestra automáticamente un cursor de software. Este cursor no aparece en la imagen final.
- **macOS** Puedes activar **Use a software cursor while snipping** en los ajustes de apariencia de la selección. Una flecha naranja en el DMG indica dónde arrastrar SnipArc para instalarlo en Aplicaciones.
- **Linux** Puedes activar el cursor de software manualmente en X11 y Wayland. En la vista previa de varios monitores de Wayland, elige **Edit or save…** para abrir la selección en el editor de imágenes integrado.

[Descargar la versión 8.4.6](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- Escanea sin conexión códigos QR y de barras en capturas e imágenes fijadas. Copia los resultados y consulta los escaneos de la sesión actual.
- El doble clic en una imagen fijada puede reducirla a miniatura y restaurar el zoom anterior con otro doble clic. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- Los modelos de IA más grandes se descargan por separado desde los ajustes. El paquete base incluye el OCR sin conexión y los componentes de IA predeterminados. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Se corrigieron fallos de detección al pasar el cursor y la posición de la opción de administrador. La versión MSIX corrige el inicio automático e incluye los componentes de IA sin conexión.
- **macOS** La captura personalizada admite tamaño, posición, retraso y ajustes preestablecidos. La vista previa es compatible con Retina y se puede abrir el editor desde la notificación de copia.
- **Linux** La ventana de control permite acceder a la captura personalizada y al historial de escaneos. Wayland admite regiones preestablecidas y avisos al copiar.

[Windows](/es/download#windows-download) · [macOS](/es/download#macos) · [Linux x86_64](/es/download#linux) · [Notas de la versión en GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **Fórmulas LaTeX en las anotaciones de texto.** Inserta fórmulas en línea o en un bloque separado con una vista previa en tiempo real. El editor permite buscar plantillas, completar comandos LaTeX y consultar el historial local. Las fórmulas se pueden volver a editar y aparecen en las capturas exportadas.
- **Barra de herramientas más personalizable.** Mueve o elimina grupos predeterminados, reorganiza u oculta los botones de confirmar y cancelar, y recupera elementos desde la biblioteca de botones.
- **Diagnósticos y actualizaciones.** Desde los ajustes puedes enviar un informe de diagnóstico o guardar un paquete de diagnóstico localmente. También puedes activar el envío automático de futuros informes de fallos. Los avisos de actualización se muestran en un momento oportuno.
- **Windows.** Se corrigió el conflicto entre mover el cursor con WASD y los atajos de las herramientas de anotación. Usa Alt+número para cambiar de herramienta. La lupa mantiene el tamaño correcto al cambiar de pantalla o de escala. La guía de inicio rápido está disponible en el menú de la bandeja.
- **macOS.** Se corrigieron la posición de la barra en la primera captura y el desplazamiento de la barra de edición de imágenes fijadas. Al guardar, la barra de captura se oculta antes de abrir el diálogo y se evita el destello negro. Se mejoraron los contornos de las fórmulas LaTeX y se corrigieron el texto en inglés en las anotaciones y los PNG exportados, la composición en pinyin y la posición de la ventana de sugerencias. Se eliminó la guía automática del primer inicio.
- **Versión preliminar para Linux.** Se eliminó el fondo sobrante de la barra de edición de las imágenes fijadas en Wayland. La guía de inicio rápido aclara que estas imágenes se abren en una ventana independiente.

[Windows](/es/download#windows-download) · [macOS](/es/download#macos) · [Linux x86_64](/es/download#linux) · [Notas de la versión en GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.1

- El OCR sin conexión, el recorte con IA y el borrador con IA se descargan al usarlos por primera vez, con progreso, velocidad, reanudación y proxy. El instalador de Windows ocupa unos 13 MB.
- La primera captura guía la elección de la barra de herramientas y muestra el progreso de descarga de IA en la misma ventana.
- El visor y el editor integrados están disponibles. En macOS, abre el DMG universal y arrastra SnipArc a Aplicaciones.
- En China continental se usa primero un servidor espejo local y, si falla, GitHub. Se corrigieron bloqueos, avisos de descarga en segundo plano y ajustes de proxy. Se añadieron 44 traducciones.

## v8.4.0 — SnipArc para macOS

- Compatible con macOS 15.0 o posterior. El DMG universal para Intel y Apple Silicon incluye SnipArc e ImagePerch.
- Captura de región y de ventana, anotación, fijación y OCR sin conexión. La barra de menús da acceso a la captura y a los ajustes.
- Inicio de sesión, comprobación de actualizaciones, verificación del DMG y reanudación de descargas. Actualiza sustituyendo las apps en Aplicaciones.
- La captura con desplazamiento, la grabación de pantalla y GIF, y WindowSift siguen disponibles en Windows. En macOS, el recorte con IA y el borrador con IA requieren su entorno de ejecución y modelos.

## v8.3.0

- Comentarios y valoraciones en la aplicación, votos de funciones, primera impresión y seguimiento de contactos.
- Nombre predeterminado: SnipArc_YYYY-MM-DD_HH-mm-ss.png. Guardado rápido, guardado automático y copia de seguridad de imágenes fijadas usan escrituras atómicas.
- Las ventanas de resultados y la captura excluyen las propias ventanas. Las ventanas externas que aparecen después se omiten y se vuelve a detectar.
- El uso de MSAA redujo la detección de tablas grandes de más de 195 ms a unos 5 ms. Se corrigió el marco de detección que quedaba en una posición anterior al perder eventos del ratón.

## v8.2.0

- Las imágenes fijadas permiten recorte con IA, borrador con IA y OCR sin conexión con selección y copia de texto.
- Acciones de ratón configurables. Se mejoraron las indicaciones de la barra, los atajos de pegatinas y el registro de atajos al iniciar. Se añadieron comentarios y exportación de un paquete de diagnóstico sin datos sensibles.

## v7.20.8

Versión histórica. Las capturas de este sitio proceden de SnipArc v7.20.9.

El ejemplo ilustra selección, anotación, copia y guardado. Las funciones y recursos dependen de la versión.

[Consultar la ayuda](/es/faq)
