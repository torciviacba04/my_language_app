# LLR 9 · Entregas

Cada ejecución trabaja en una sola entrega pendiente, en orden. Revisar primero lo que ya funciona. Marcar [x] únicamente con pruebas satisfactorias e incluir el cambio de estado en el commit. Dejar constancia de pruebas y limitaciones al final del archivo. Conservar los cinco idiomas, IndexedDB, sincronización, privacidad, uso gratuito y PWA offline. No subir datos reales. Mantener la estética de cuaderno de viaje con ilustraciones propias, accesibilidad y modo oscuro. Probar celular y computadora, flujos completos, datos anteriores y caché al actualizar. Actualizar versión y verificar GitHub Pages. Evitar dependencias de pago.

- [x] 1 · Diseño. Temas de ciudades, navegación consistente, ilustraciones e iconos, vistas amplias de actividades, movimiento suave, aviso de actualización, errores de diseño y caché.
- [x] 2a · Juegos clásicos. Dar identidad propia al crucigrama tipo periódico con dificultad, al ahorcado animado con categorías, a las cartas ilustradas con sonido y a la sopa de letras con arrastre táctil. Conservar los tableros guardados.
- [x] 2b · Nuevos juegos. Detective con pistas lingüísticas, escape room original, restaurante con pedidos a tiempo y aeropuerto con problemas de viaje. Rondas variadas, pistas y explicación de errores.
- [x] 2c · Trivia de historia, cultura, geografía y gastronomía. Revisar todos los juegos y la ronda guiada.
- [x] 3a · Profesor. Detectar recaídas después de aciertos, ejercicios específicos de dificultades, adaptación al desempeño, explicaciones de la respuesta y distinción de errores frente a sugerencias de naturalidad. Examen integral cada cinco lecciones.
- [x] 3b · Progreso. Radar por habilidad, calendario anual, palabras dominadas, en proceso y olvidadas, tiempo activo real, comparación mensual, evolución de errores, estimación prudente de avance MCER con datos suficientes e informe semanal personalizado.
- [x] 4a · Biblioteca. Estantería con portadas, novelas originales graduadas por capítulos, lectura bilingüe paralela, diccionario contextual, cuadernos interactivos, historietas ilustradas y club de lectura semanal.
- [x] 4b · Pronunciación. Voz propia y referencia comparables, ondas reales, reproducción lenta por fragmentos, sonidos difíciles para hispanohablantes, dictados progresivos y práctica de entonación. Sin falsas puntuaciones fonéticas. Privacidad y alternativa sin micrófono.
- [x] 5 · Leo. Mejorar ilustración, perspectiva de habitaciones, caminar, comer, dormir y estudiar animados, jardín con crecimiento, ropa y decoración, clima y estaciones, mascotas desbloqueables y álbum de viajes.
- [x] 6a · Simulador. Personaje configurable, ciudad, trabajo, alojamiento, dinero, energía, relaciones, barrios y establecimientos desbloqueables. Escenarios ilustrados, entrevistas, médico y encuentros sociales. Respuestas escritas libres con evaluación acotada y decisiones con consecuencias persistentes.
- [x] 6b · Celular virtual enlazado al simulador. Chats ficticios, correo, redes simuladas, noticias graduadas, menús, anuncios inmobiliarios, recetas, formularios y trámites. Conectar mensajes, reservas y pedidos orales dentro de una historia.
- [x] 7 · Colecciones. Pasaporte tipo documento con sellos ilustrados de monumentos, álbum de postales, trofeos y vitrinas, eventos culturales de calendario, premios por constancia y superación, certificados internos de nivel. Auditoría final de las entregas y regresiones.

## Verificación


### Procedimiento de versión

Para cada publicación, usar la misma versión de caché en sw.js y en el receptor de llr-version de index.html. Cambiar también la etiqueta del pie de página, la comprobación de instalación de sw.js y los enlaces de registro en index.html, actualizar.html y pasaporte.html. Incluir los recursos nuevos en el manifiesto de caché. Conservar las rutas existentes mientras haya instalaciones que dependan de ellas. En un contexto limpio de Chromium probar la instalación de la versión anterior, crear datos ficticios, cambiar el servidor a la nueva versión sin cambiar el origen, abrir actualizar.html y recargar sin conexión. Comprobar que el aviso queda oculto cuando coincide la versión y aparece si hay otra más nueva. No usar datos privados en estas pruebas.

**Etapa 1 · LLR 9.0**. Chromium a 320, 390 y 1280 px. Navegación, buscador, cambio de postal independiente del idioma, vistas de juegos y lectura. Actualización local desde 8.8 conservando sello de prueba. Pasaporte y teclado después de recargar sin conexión. Se verificó el aviso con un mensaje de versión posterior simulado. Falta verificación en dispositivos físicos.

**Etapa 2a · LLR 9.1**. Crucigrama de estilo periodístico con tres niveles de ayuda, Ahorcado con globo animado y cinco categorías además del modo mixto, Memotest ilustrado con sonido opcional y sopa de letras con arrastre y selección por toques. Se mantuvieron los identificadores de los tableros. Chromium a 320 y 1280 px, partidas completas de los cuatro juegos, apertura en cinco idiomas, pruebas de modo oscuro y silencio. Actualización local desde 9.0 con una palabra guardada, recarga offline, apertura de los 60 tableros y simulación del aviso de nueva versión. El tacto se simuló en Chromium y no se probaron dispositivos físicos.

**2b · LLR 9.2** — Arcade incorpora La cámara perdida, La salida del faro, Servicio de mesa y Vuelo LLR 428. Cada juego ofrece variantes, pistas, explicación de errores y reintentos.

Se completaron 40 partidas en Chromium con los cinco idiomas y anchos de 320 y 1280 px. Se probaron pistas, errores, reintentos y vencimiento del reloj. Al actualizar desde 9.1 se conservó la palabra resuelta del crucigrama, cambió la caché y se abrieron los cuatro juegos nuevos sin conexión. Se comprobó el aviso con un mensaje simulado. Pruebas en pantallas emuladas, sin dispositivos físicos. El audio opcional depende de las voces disponibles en el equipo.

**2c · LLR 9.3** — Se retiró el karaoke del alcance por pedido de la usuaria. Trivia cultural con 40 preguntas originales (8 por idioma), traducción opcional, cuatro temas, ronda mixta, explicaciones y repaso de errores. La ronda guiada acepta Enter en traducción, evita registrar respuestas vacías y limpia la pista entre ejercicios de gramática.

Pruebas en Chromium a 320 y 1280 px, sin dispositivos físicos. Revisión de los 13 juegos y la ronda guiada, con pruebas de los cinco idiomas, correcciones y reintentos en trivia. Se corrigió el recorte de respuestas en celular. Actualización local de 9.2 a 9.3 con cambio de caché, palabra del crucigrama conservada y apertura de juegos sin conexión. Datos de prueba locales, sin cuentas reales.

### LLR 9.4 · Entregas 3a a 7

Por pedido de continuar con todo el plan se probaron los módulos por etapas y se agruparon en una sola actualización de la PWA. Se mantuvo fuera el karaoke.

- **3a.** Aprender → Profesor personal. El taller prioriza recaídas y errores repetidos, reduce las pistas con los aciertos y separa las sugerencias etiquetadas solo como estilo. Examen por cada cinco clases registradas con ejercicios escritos, escucha y autoevaluación. La comparación de respuestas usa modelos y alternativas guardadas.
- **3b.** Aprender → Mi evolución. Radar de cinco clases, calendario, informe de siete días, comparación de tres meses y proyección orientativa solo con diez registros y dos avances sostenidos. Se estima tiempo activo entre interacciones cercanas desde esta versión.
- **4a.** Biblioteca → Novelas y club semanal. Dos historias originales muy breves con tres capítulos cada una, viñetas, texto paralelo, expresiones seleccionadas, ejercicios y debate personal semanal. Sin red social ni diccionario universal.
- **4b.** Hablar → Estudio de voz. Ocho pistas por idioma, ondas de audio, reproducción lenta por mitades, dictado y contrastes. El micrófono es optativo. Las grabaciones se descartan al salir. No se puntúa la fonética.
- **5.** Juegos → Casa de Leo → Jardín y álbum. Perspectiva de la habitación, crecimiento, movimientos, plantas, compañeros, clima y recuerdos ilustrados.
- **6a y 6b.** Aprender → Mi ciudad. Simulación independiente de los ocho capítulos originales. Decisiones persistentes, diez situaciones y teléfono ficticio con comunicaciones guionadas y noticias en tres franjas. El dictado depende del navegador y puede usar servicios externos. La validación comprueba palabras en orden, no interpreta libremente cualquier frase.
- **7.** Juegos → Colecciones. Sellos ilustrados vinculados al pasaporte, postales con notas, trofeos, eventos mensuales y certificados internos imprimibles.

Pruebas locales con datos sintéticos en Chromium a 320 y 1280 px. Cinco idiomas, navegación, exámenes, recuperación, radar en modo oscuro, persistencia de apuntes y tarjetas, aislamiento por idioma, lecturas, micrófono simulado, jardín, ciudad, teléfono, colecciones y regresión de Arcade. Actualización desde 9.3 con palabra del crucigrama conservada, recarga sin red y audio local. Sin cuentas reales, dispositivos físicos ni verificación acústica de micrófonos reales.

### LLR 9.5 · Radio del barrio

- **Biblioteca → Novelas y club semanal → Cinco campanadas.** Historia original de cuatro capítulos A2–B1+ en los cinco idiomas. Lectura paralela, tarjetas, notas, preguntas de comprensión y escucha con la voz del dispositivo.
- **Aprender → Mi ciudad → En el aire.** Cuatro decisiones con dos alternativas cada una. Reconstrucción de frases, pistas, consecuencias en el saldo y los vínculos, diario y repaso de los diálogos elegidos. También se entra por el celular virtual. La trama es guiada.
- **Aprender → Profesor personal → Mi sesión de hoy.** Tres, cinco u ocho ejercicios. Combina material de clase, gramática, vocabulario, lectura y diálogos según los datos disponibles. Segundo intento al final y calendario propio de práctica de 1, 3, 7 o 14 días. Valida contra modelos y alternativas guardadas, sin calificar el MCER.

Pruebas locales en Chromium a 320 y 1280 px con cinco idiomas y datos sintéticos. Dos recorridos de la radio, comprensión, errores y reintentos, sesión de cuatro aciertos, persistencia del saldo y del próximo repaso, navegación, comportamiento anterior de la ciudad y aislamiento por idioma. Actualización desde 9.4 conservando el crucigrama y apertura sin conexión. Sin teléfonos físicos ni cuentas reales. La narración requiere una voz compatible.

### LLR 10.0 · La casa del puente

- Inicio con acceso a la siguiente actividad y al profesor. Plan diario, ruta y entrenamiento disponibles en «Otras formas de practicar». Leo vuelve a llevar el atuendo del idioma y el cuaderno. Se respeta la reducción de movimiento.
- Campaña original en cinco idiomas con 15 capítulos y seis prácticas por capítulo, disponibles sin bloqueo. Lectura, vocabulario, orden, charla guiada, parejas y dictado. Las 15 decisiones del barrio definen dos finales. Disponible en Biblioteca, Hablar, Mi ciudad y Juegos.
- El profesor reúne pendientes de ejercicios, lecturas, conversaciones y juegos. Dos aciertos sin ayuda los retiran. El modelo detecta diferencias de orden, letras repetidas, marcas diacríticas y palabras omitidas o adicionales. No se archivan los mensajes de las charlas.
- Arcade con filtros, parejas y entrevistas de dificultad progresiva. Selector de voz del dispositivo y velocidad. La voz y el dictado dependen del navegador. No se evalúa la fonética.
- Actualización de IndexedDB más tolerante, comparación de cuadernos independiente del orden de las propiedades, protección contra cambios durante la sincronización y copia recuperable en Mi cuenta de una clase local reemplazada al descargar otra versión. Las ediciones del mismo registro usan la marca de tiempo. Se redujeron escrituras de tiempo de uso.

Pruebas en Chromium con datos sintéticos. Campaña completa a 320 px y muestra de escritorio a 1280 px, claro y oscuro, cinco idiomas, regresiones de Arcade, rutas, cuaderno, radio, audio simulado, ciudad, colecciones y jardín. Actualización desde 9.5 conservando crucigrama, reinicio offline y audio local. Dos contextos de navegador con servicio simulado para ediciones independientes sin conexión, reconexión, sincronización repetida sin escrituras redundantes y copia anterior de clase. No se utilizaron cuentas reales ni dispositivos físicos. No se comprobó la calidad acústica de las voces.

## LLR 11.0 · Práctica en contexto

- Academia ofrece 30 pares de consignas en italiano, francés, inglés, alemán y portugués. Cada par trabaja una construcción en dos contextos. La práctica libre por banda A1–C2 muestra la regla y la frase completa y permite oírla si el dispositivo tiene voz compatible. Son muestras orientativas, sin certificación ni ascenso automático.
- Profesor personal alterna temas, prioriza dificultades y refuerza la banda anterior tras una sesión por debajo del 50 %. Los segundos intentos no reemplazan el resultado inicial. Los pendientes de la campaña requieren dos aciertos sin pista en días diferentes.
- La conversación guiada permite comparar la primera intervención con el modelo y guardar el modelo. Se ampliaron los términos de búsqueda y Leo reacciona al foco respetando la reducción de movimiento.
- La sincronización conserva también la versión remota desplazada por una clase más reciente. La actualización reutiliza audio, videos y fuentes sin cambios de 10.0.

Pruebas con datos sintéticos en Chromium a 320 y 1280 px, los cinco idiomas, días simulados, campaña, juegos, biblioteca, ciudad, jardín, radio, navegación y actualización offline desde 10.0 conservando el crucigrama. Formulario de alta y dos dispositivos con servicio simulado. Queda pendiente la validación en equipos físicos, con correo real y con docentes nativos.

## LLR 12.0 · Universidad

Acceso desde Aprender → Universidad. Seis módulos por idioma, práctica libre y avance secuencial con trabajo reformulado, parcial y final acumulativo al 80 %. Se reutilizan los bancos de Academia y Taller y se suman contrastes y excepciones. Aprobar registra una actividad interna y no modifica el MCER. Los simulacros orientativos combinan bloques independientes y no equivalen a exámenes oficiales.

- Profesor y Leo conectan errores importados, sugerencias de estilo, modelos, repaso y recomendaciones. Las reglas de interferencia son ejemplos acotados.
- Laboratorio con pares, entonación, grabación temporal, autoevaluación y voces del dispositivo. Boletín ficticio graduado por extensión, registro, regionalismos, transcripción por frase y versos originales de dominio público con atribución.
- Diario y trabajos con versiones, comparación de palabras distintas, expediente y seguimiento de aciertos sin ayuda. La revisión escrita es propia o externa. Los textos se incluyen en el cuaderno sincronizado.
- Memoria separa reconocimiento y producción en su banco y comprueba la recuperación en ventanas de 7–29, 30–89 y 90 o más días. No se imputan resultados faltantes.

Pruebas en Chromium con datos sintéticos. Vistas en los cinco idiomas y seis bandas a 320 y 1280 px, grabación con dispositivo simulado, preguntas, trabajos, parcial y final, reloj simulado para retención, sincronización simulada y actualización desde 11.0 con un crucigrama parcial y reinicio offline. Sin certificación, corrección semántica libre, validación fonética ni prueba con cuentas reales.

## LLR 13.0 · Aplicación, conversación e inmersión

- Universidad incorpora tres situaciones nuevas por módulo en cada idioma, 90 en total. Los fallos y las pistas se registran por día. Un acierto independiente resuelve la prioridad. La repetición en distintos días es una señal de práctica, sin atribuir una causa psicológica.
- El plan permite hasta doce bloques de cinco minutos. Prioriza tarjetas, interés elegido, desempeño y dificultades repetidas. El tiempo es orientativo y el seguimiento de bloques es manual.
- Dos conversaciones guiadas por idioma, una entre amigos y una entrevista. Cada una tiene una repregunta, dos imprevistos posibles y comentarios al cierre basados en reglas. Las variantes de audio requieren una voz local.
- Diccionario con búsqueda en español, idioma de estudio y vocabulario importado. Por idioma incluye 50 entradas básicas, 10 verbos regulares con seis tablas de seis personas, ejemplos, cuatro grupos de adjetivos, contrastes y lectura. Wiktionary es opcional y requiere conexión.
- Inmersión optativa por idioma en Perfil → Apariencia e idioma. El porcentaje se aplica al catálogo de etiquetas, con redondeo, y no al total del texto visible. Se puede mantener pulsada una etiqueta traducida o usar Alt + Enter para consultar el original. Ajustes móviles en plan, diccionario y práctica, movimiento reducido y detalles de Leo.

Pruebas con datos sintéticos en Chromium. Cinco idiomas a 320 y 1280 px, nuevas consignas, roles, diccionario, activación y reversión de inmersión, navegación, Universidad, juegos, lectura, voz simulada y campaña. Actualización desde 12.0 con partida parcial, reinicio y guardado offline. Sincronización con dos contextos y servicio simulado. La revisión es parcial y no sustituye una validación lingüística independiente o pruebas en dispositivos físicos.
