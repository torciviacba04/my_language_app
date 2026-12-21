# LLR 9 · Entregas

Cada ejecución trabaja en una sola entrega pendiente, en orden. Revisar primero lo que ya funciona. Marcar [x] únicamente con pruebas satisfactorias e incluir el cambio de estado en el commit. Dejar constancia de pruebas y limitaciones al final del archivo. Conservar los cinco idiomas, IndexedDB, sincronización, privacidad, uso gratuito y PWA offline. No subir datos reales. Mantener la estética de cuaderno de viaje con ilustraciones propias, accesibilidad y modo oscuro. Probar celular y computadora, flujos completos, datos anteriores y caché al actualizar. Actualizar versión y verificar GitHub Pages. Evitar dependencias de pago.

- [x] 1 · Diseño. Temas de ciudades, navegación consistente, ilustraciones e iconos, vistas amplias de actividades, movimiento suave, aviso de actualización, errores de diseño y caché.
- [x] 2a · Juegos clásicos. Dar identidad propia al crucigrama tipo periódico con dificultad, al ahorcado animado con categorías, a las cartas ilustradas con sonido y a la sopa de letras con arrastre táctil. Conservar los tableros guardados.
- [x] 2b · Nuevos juegos. Detective con pistas lingüísticas, escape room original, restaurante con pedidos a tiempo y aeropuerto con problemas de viaje. Rondas variadas, pistas y explicación de errores.
- [x] 2c · Trivia de historia, cultura, geografía y gastronomía. Revisar todos los juegos y la ronda guiada.
- [ ] 3a · Profesor. Detectar recaídas después de aciertos, ejercicios específicos de dificultades, adaptación al desempeño, explicaciones de la respuesta y distinción de errores frente a sugerencias de naturalidad. Examen integral cada cinco lecciones.
- [ ] 3b · Progreso. Radar por habilidad, calendario anual, palabras dominadas, en proceso y olvidadas, tiempo activo real, comparación mensual, evolución de errores, estimación prudente de avance MCER con datos suficientes e informe semanal personalizado.
- [ ] 4a · Biblioteca. Estantería con portadas, novelas originales graduadas por capítulos, lectura bilingüe paralela, diccionario contextual, cuadernos interactivos, historietas ilustradas y club de lectura semanal.
- [ ] 4b · Pronunciación. Voz propia y referencia comparables, ondas reales, reproducción lenta por fragmentos, sonidos difíciles para hispanohablantes, dictados progresivos y práctica de entonación. Sin falsas puntuaciones fonéticas. Privacidad y alternativa sin micrófono.
- [ ] 5 · Leo. Mejorar ilustración, perspectiva de habitaciones, caminar, comer, dormir y estudiar animados, jardín con crecimiento, ropa y decoración, clima y estaciones, mascotas desbloqueables y álbum de viajes.
- [ ] 6a · Simulador. Personaje configurable, ciudad, trabajo, alojamiento, dinero, energía, relaciones, barrios y establecimientos desbloqueables. Escenarios ilustrados, entrevistas, médico y encuentros sociales. Respuestas escritas libres con evaluación acotada y decisiones con consecuencias persistentes.
- [ ] 6b · Celular virtual enlazado al simulador. Chats ficticios, correo, redes simuladas, noticias graduadas, menús, anuncios inmobiliarios, recetas, formularios y trámites. Conectar mensajes, reservas y pedidos orales dentro de una historia.
- [ ] 7 · Colecciones. Pasaporte tipo documento con sellos ilustrados de monumentos, álbum de postales, trofeos y vitrinas, eventos culturales de calendario, premios por constancia y superación, certificados internos de nivel. Auditoría final de las entregas y regresiones.

## Verificación


### Procedimiento de versión

Para cada publicación, usar la misma versión de caché en sw.js y en el receptor de llr-version de index.html. Cambiar también la etiqueta del pie de página, la comprobación de instalación de sw.js y los enlaces de registro en index.html, actualizar.html y pasaporte.html. Incluir los recursos nuevos en el manifiesto de caché. Conservar las rutas existentes mientras haya instalaciones que dependan de ellas. En un contexto limpio de Chromium probar la instalación de la versión anterior, crear datos ficticios, cambiar el servidor a la nueva versión sin cambiar el origen, abrir actualizar.html y recargar sin conexión. Comprobar que el aviso queda oculto cuando coincide la versión y aparece si hay otra más nueva. No usar datos privados en estas pruebas.

**Etapa 1 · LLR 9.0**. Chromium a 320, 390 y 1280 px. Navegación, buscador, cambio de postal independiente del idioma, vistas de juegos y lectura. Actualización local desde 8.8 conservando sello de prueba. Pasaporte y teclado después de recargar sin conexión. Se verificó el aviso con un mensaje de versión posterior simulado. Falta verificación en dispositivos físicos.

**Etapa 2a · LLR 9.1**. Crucigrama de estilo periodístico con tres niveles de ayuda, Ahorcado con globo animado y cinco categorías además del modo mixto, Memotest ilustrado con sonido opcional y sopa de letras con arrastre y selección por toques. Se mantuvieron los identificadores de los tableros. Chromium a 320 y 1280 px, partidas completas de los cuatro juegos, apertura en cinco idiomas, pruebas de modo oscuro y silencio. Actualización local desde 9.0 con una palabra guardada, recarga offline, apertura de los 60 tableros y simulación del aviso de nueva versión. El tacto se simuló en Chromium y no se probaron dispositivos físicos.

**2b · LLR 9.2** — Arcade incorpora La cámara perdida, La salida del faro, Servicio de mesa y Vuelo LLR 428. Cada juego ofrece variantes, pistas, explicación de errores y reintentos.

Se completaron 40 partidas en Chromium con los cinco idiomas y anchos de 320 y 1280 px. Se probaron pistas, errores, reintentos y vencimiento del reloj. Al actualizar desde 9.1 se conservó la palabra resuelta del crucigrama, cambió la caché y se abrieron los cuatro juegos nuevos sin conexión. Se comprobó el aviso con un mensaje simulado. Pruebas en pantallas emuladas, sin dispositivos físicos. El audio opcional depende de las voces disponibles en el equipo.

**2c · LLR 9.3** — Se retiró el karaoke del alcance por pedido de la usuaria. Trivia cultural con 40 preguntas originales (8 por idioma), traducción opcional, cuatro temas, ronda mixta, explicaciones y repaso de errores. La ronda guiada acepta Enter en traducción, evita registrar respuestas vacías y limpia la pista entre ejercicios de gramática.

Pruebas en Chromium a 320 y 1280 px, sin dispositivos físicos. Revisión de los 13 juegos y la ronda guiada, con pruebas de los cinco idiomas, correcciones y reintentos en trivia. Se corrigió el recorte de respuestas en celular. Actualización local de 9.2 a 9.3 con cambio de caché, palabra del crucigrama conservada y apertura de juegos sin conexión. Datos de prueba locales, sin cuentas reales.
