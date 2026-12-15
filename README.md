# Language Learning Revolution (LLR)

Cada persona empieza sin clases, tarjetas ni nivel asignado. Los ejercicios de audio son material de práctica compartido y no afectan las notas.
Cuaderno local de italiano, francés, inglés, alemán y portugués.

## Abrir e instalar
[Entrá en LLR](https://torciviacba04.github.io/my_language_app/) con internet y esperá que aparezca «Disponible sin conexión». Tocá «Instalar la app». En iPhone usá Safari → Compartir → Agregar a inicio. En Android usá Chrome → ⋮ → Agregar a la pantalla principal → Instalar.

## Usar el cuaderno
1. Elegí el idioma y tocá Preparar próxima clase. Escribí tu objetivo y copiá el contexto en ChatGPT.
2. Cuando termine la clase, pegá el Prompt de cierre en ese mismo chat. Indicá fecha y número de lección si hace falta.
3. Copiá el JSON de la respuesta y pegalo en Importar lección. Revisá Mi progreso y Repaso.
4. En Respaldos exportá tu archivo JSON con frecuencia e importalo para cambiar de dispositivo. Nunca subas ese archivo al repositorio.

Sin cuenta, las clases, notas y tarjetas se guardan solo en este navegador. El modo privado o borrar datos del sitio puede eliminarlas. El tema es una preferencia local. ChatGPT requiere conexión.

## Publicación gratuita
En GitHub, Settings → Pages → Deploy from a branch → main → / (root) → Save. Esperá unos minutos. Al actualizar la app cambiá la versión de la caché en sw.js y el número al pie de index.html.

Si ves una versión anterior, [actualizá LLR](https://torciviacba04.github.io/my_language_app/actualizar.html) desde el mismo navegador donde guardaste tus clases.

## Cuenta opcional
En Ingresar → Crear cuenta, usá tu correo y una contraseña nueva para LLR. Confirmá el correo y volvé a la app para ingresar. Si el enlace de confirmación termina en una página que no carga, volvé a abrir LLR e intentá ingresar. Desde Mi cuenta → Traer mis datos locales podés copiar clases, notas y repasos de este navegador. Exportá antes una copia de respaldo.

La cuenta guarda clases, repasos, notas y metas en Supabase. Cada cuenta tiene su propia copia local en este dispositivo. Mantené la sesión iniciada para estudiar sin conexión. Volvé a abrir LLR con internet y esperá a ver Sincronizado antes de pasar de dispositivo. Las clases se identifican por idioma y número. Evitá importar versiones diferentes de una misma lección en distintos dispositivos. Para notas, metas y tarjetas prevalece el cambio más reciente. Usá un dispositivo de confianza. Cerrar sesión conserva la copia local para la próxima vez que ingreses.

## Audio
Cada idioma ofrece dos rondas de cuatro ejercicios. Los audios sintéticos incluidos se generaron con Piper. Esperá que termine la descarga inicial para practicar sin conexión.

Voces de [Piper](https://huggingface.co/rhasspy/piper-voices) con ritmo ajustado, volumen normalizado y conversión a MP3. Thorsten y Tugão utilizan datos CC0. [Cori, Hi-Fi TTS de NVIDIA, grabaciones de Cori Samuel](https://www.openslr.org/109/), [Serena, committa](https://huggingface.co/datasets/committa/serena-synthetic-it-27h) y [SIWIS, base de voz en francés](https://datashare.is.ed.ac.uk/handle/10283/2353) utilizan datos [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Cliente local @supabase/supabase-js 2.57.4, licencia en SUPABASE-LICENSE.txt.

## LLR 6.0
En Biblioteca encontrás el diagnóstico orientativo, el diccionario, las reglas y los errores. En Más podés hacer retos, equipar al león, consultar el informe, guardar un PDF desde Imprimir y configurar el perfil. El diagnóstico periódico repite las preguntas como referencia. Una nota de nivel importada tiene prioridad. El tiempo activo se estima entre interacciones. El entrenamiento diario incluye práctica inicial si todavía no hay tarjetas pendientes.

En Audio abrí Diálogos para practicar con dos voces. La grabación para comparar se descarta al salir. Algunas funciones de lectura de palabras necesitan voces instaladas. Los 30 diálogos sintéticos se generaron con Piper, con pausas, ajustes de ritmo y normalización. Además de los créditos anteriores se usaron voces de Paola, Faber, Kerstin, Thorsten y Tugão con datos CC0 y [Alba](https://datashare.ed.ac.uk/handle/10283/3270) con datos CC BY 4.0. Los diálogos talk/fr*.mp3 incluyen material derivado de [UPMC Jessica](https://github.com/marytts/upmc-jessica-data) y [UPMC Pierre](https://github.com/marytts/upmc-pierre-data) y están disponibles bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

El perfil y el historial de práctica forman parte del cuaderno. La última edición o eliminación de una clase prevalece al sincronizar. Eliminar una clase conserva registros independientes de práctica, que pueden contener texto de las tarjetas. Los respaldos personales deben guardarse en privado. Eliminar la cuenta no borra los archivos descargados ni las copias locales de otros dispositivos.

## LLR 6.1 · Mi ruta libre
Sin importar una clase, elegí uno de seis temas o tocá Continuar. Cada idioma tiene 30 frases modelo. Practicá su significado, el orden y la escritura de memoria. El corrector compara con la ficha y puede rechazar alternativas válidas. Los aciertos programan repasos a 1, 3 y 7 días. Los errores vuelven en 10 minutos y se pueden reintentar enseguida. El avance de la ruta se guarda por idioma sin asignar un nivel MCER. Cada tema dominado da una medalla y 15 monedas una sola vez. Hay tres misiones diarias adicionales y nuevos accesorios en Más.

## LLR 6.2 · Libros de actividades
Elegí Italiano o Francés y entrá en Biblioteca → Libro de actividades. Cada página permite escribir, consultar pistas, guardar borradores y corregir contra las respuestas previstas. Las actividades seleccionadas funcionan sin conexión. Los enlaces a los originales requieren internet. Los borradores, las correcciones y la última página se incluyen en el respaldo del cuaderno y en la sincronización de cuenta.

### Material educativo adaptado
LLR seleccionó ejercicios y tarjetas, tradujo las consignas al español, agregó pistas, simplificó ejemplos y adaptó la presentación y corrección. Los materiales conservan sus licencias respectivas. Cada página incluye un enlace directo a la fuente y su licencia.

- [Piacere!](https://pressbooks.uiowa.edu/piacere/) © Lucia Gemmani, Irene Lottini y Claudia Sartini-Rideout. Ejercicios sobre avere, números, sustantivos, artículos, preposiciones y passato prossimo bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- [Français Interactif](https://utexas.pressbooks.pub/francais-interactif/) © Dr. Morgane Haesen, University of Texas at Austin. [Être](https://utexas.pressbooks.pub/francais-interactif/chapter/le-verbe-etre/) y [artículos indefinidos](https://utexas.pressbooks.pub/francais-interactif/chapter/les-articles-indefinis/) bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Números](https://utexas.pressbooks.pub/francais-interactif/chapter/les-nombres-0-69/) bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). [Avoir](https://utexas.pressbooks.pub/francais-interactif/chapter/le-verbe-avoir/) bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## LLR 6.3 · Lecturas y capítulos nuevos
Biblioteca incluye 130 respuestas en Piacere! y 59 en Français Interactif. Las páginas nuevas se agregaron al final para conservar los índices anteriores. Las adaptaciones de Piacere! sobre artículos, presente y condicional mantienen CC BY-NC-SA 4.0. En Français Interactif las actividades adaptadas de [verbos en -er](https://utexas.pressbooks.pub/francais-interactif/chapter/les-verbes-en-er-reguliers/), [aller](https://utexas.pressbooks.pub/francais-interactif/chapter/le-verbe-aller/) y [faire](https://utexas.pressbooks.pub/francais-interactif/chapter/le-verbe-faire/) mantienen CC BY 4.0 y las de [interrogativos](https://utexas.pressbooks.pub/francais-interactif/chapter/les-mots-interrogatifs/) mantienen CC BY-NC-SA 4.0. Créditos y enlaces a licencias en la sección anterior.

Lectura guiada ofrece tres fragmentos del primer capítulo por obra con 12 preguntas propias por idioma. Fuentes de los originales de dominio público en Project Gutenberg, [Le avventure di Pinocchio de Carlo Collodi](https://www.gutenberg.org/ebooks/52484) y [Le tour du monde en quatre-vingts jours de Jules Verne](https://www.gutenberg.org/ebooks/800). Las lecturas tienen marcadores propios y aceptan las variantes previstas en cada pregunta. Los enlaces a los textos completos requieren internet.

## LLR 6.4 · Conversá con Leo
En Audio, elegí Conversá con Leo, una situación, una dificultad y una palabra para practicar. El tema propio se escribe en el idioma de estudio. El nivel sugerido proviene de las clases o del diagnóstico, y podés modificarlo. Se proponen cinco intervenciones guiadas con preguntas preparadas y algunas bifurcaciones por palabras clave. La modalidad de tema propio usa preguntas generales. No se utiliza una API de conversación ni se evalúa la pronunciación.

Tocá Dictar respuesta, hablá y detené el dictado. Revisá el texto antes de responder. Según el navegador, el proveedor de dictado puede procesar la voz en línea. Podés optar por escribir o grabarte y escucharte localmente. Sin texto se sigue el diálogo base. Al cerrar se descarta la conversación. El registro de actividad guarda el tipo de práctica y la fecha, sin audio ni transcripciones. Para pedir una revisión más profunda, copiá la charla al final y pegala en ChatGPT.

Las preguntas grabadas en leo/ se sintetizaron con Piper y las voces Serena, SIWIS, Cori, Thorsten y Tugão acreditadas en Audio, con ajustes de ritmo y volumen. Las voces locales disponibles pueden leer temas personalizados. Sin voz local, la primera pregunta personalizada se escucha sin el tema escrito.
