'use strict'

const HELP_DB = {
  s: `*/s* — Convierte imagen o video en sticker.

*Formas de usarlo:*
1. Envía una *imagen o video* y en el *caption* escribe /s
2. *Responde* (reply) a una imagen o video ya enviada escribiendo solo /s
3. /s https://enlace.com/imagen.jpg

Escribir solo /s sin responder a nada *no* crea sticker (no usa el último medio del chat).
Si responde a un video, el sticker saldrá animado (máx. duración configurada).`,

  sticker: 'Igual que /s. Ver */ayuda s*.',

  'wy-st': `*/wy-st <texto>* — Write Your Sticker.
Sticker con fondo blanco y texto negro centrado (estilo limpio).

Ejemplo:
/wy-st 67:0
/wy-st Hola mundo

Alias: /wyst · /texto
Ideal para frases cortas.`,

  texto: `Alias de */wy-st*. Ver */ayuda wy-st*.`,

  tts: `*/tts <texto>* — Convierte texto a voz (audio).

Ejemplo:
/tts Hola, esto es una prueba

Idioma por defecto: español. Máx. ~200 caracteres.`,

  clima: `*/clima <ciudad>* — Clima actual de una ciudad.

Ejemplo:
/clima Caracas
/clima Madrid
/clima Buenos Aires

Muestra temperatura, sensación térmica, humedad y condición.`,


  cancel: `*/cancel* — Cancela una operación en curso.

Formas de usarlo:
1. *Responde* al mensaje de progreso (la barra %) con /cancel
2. Escribe /cancel a secas para detener tu tarea actual

También sirve: /cancelar

Ejemplos:
• Estás creando un sticker con /s-a y te arrepientes → responde al progreso con /cancel
`,

  qr: `*/qr <texto o enlace>* — Genera un código QR y lo envía como sticker.

Muy útil en el móvil para:
• Compartir un enlace sin copiarlo
• Código WiFi: /qr WIFI:S:NombreRed;T:WPA;P:tuclave;;
• Cualquier texto corto

Ejemplos:
/qr https://wa.me/
/qr Hola desde TAVIK`,

  cut: `*/cut* — Recorta la imagen o video a cuadrado 1:1 (centrado).

Uso: *responde* a una imagen, video o *archivo/documento* de imagen/video con /cut.
También puedes enviar el media con /cut en el caption.
El resultado se envía de nuevo (imagen o video según el original).`,

  stimg: `*/stimg* — Convierte un sticker en imagen PNG.

Uso: *responde* a un sticker con /stimg.
Sirve para editar el sticker en otra app o guardarlo como foto.
Alias: /toimg · /st2img
Funciona con stickers estáticos y animados (exporta el primer frame).`,

  stmp4: `*/stmp4* — Convierte un sticker (animado o no) en video MP4.

Uso: *responde* a un sticker con /stmp4.
Si el sticker tenía audio, intenta incluirlo.
v3.5.0: conserva la duración completa del sticker (ya no se corta a 5–7s).
Alias: /st2mp4 · /stickervideo`,

  as: `*/as* — Combina un sticker con un audio.

Uso del comando */as*:
1. Responde a un *audio* con un *sticker* (o al revés) y escribe /as
2. O responde a uno de los dos con /as

*Siempre activo* (sin escribir /as):
• Solo funciona enviando un *audio* respondiendo a un *sticker*.
• Si envías un sticker respondiendo a un audio, NO se combina.

Si el audio dura más que el sticker, se recorta.
Alias: /audio-sticker`,

  news: `*/news* — Muestra los comandos nuevos de esta versión.

Lista solo lo añadido recientemente, por categoría.
Alias: /novedades · /nuevo`,


  vd: `*/vd <link>* — Descarga video o imagen desde un enlace.

Soporta (según disponibilidad): YouTube, TikTok, X/Twitter, Instagram, Pinterest, etc.

Ejemplo:
/vd https://www.youtube.com/watch?v=...

El archivo se envía al chat (límite de tamaño de WhatsApp).`,

  's-a': `*/s-a* — Sticker animado con audio.

Uso:
1. Responde a un *video* con /s-a
2. Envía el video con /s-a en el caption
3. /s-a <link> (TikTok, Facebook, Pinterest…)

Si la subida nativa falla o tarda demasiado, el bot envía el sticker y el audio por separado.
También: */s-a recortar* (o crop / 1:1) fuerza el video a cuadrado antes del sticker.\n\nUsa /cancel respondiendo al progreso para abortar.`,

  novios: `*/novios @usuario* — Forma pareja al instante (sin confirmación).

Ejemplo: /novios @Maria
No puedes ponerte de novio contigo mismo. Si ya tienes relación, usa /romper primero.`,

  casarse: `*/casarse @usuario* — Envía una propuesta de matrimonio.

El otro usuario debe responder en este chat con:
• /aceptar  (en menos de 2 minutos)
• /rechazar

Solo puede haber una propuesta pendiente a la vez por persona.`,

  aceptar: `*/aceptar* — Acepta la propuesta de matrimonio pendiente hacia ti.

Debes usarlo en el mismo chat donde te propusieron y antes de que expire (2 min).`,

  rechazar: `*/rechazar* — Rechaza la propuesta de matrimonio pendiente.`,

  romper: `*/romper* o */romper @usuario* — Termina tu relación actual.

Si no mencionas a nadie, rompe la relación que tengas activa.`,

  pareja: `*/pareja* — Muestra con quién estás y desde cuándo (si tienes relación).`,

  '8ball': `*/8ball <pregunta>* — La bola 8 mágica responde al azar.

Ejemplo: /8ball ¿Aprobaré el examen?`,

  ship: `*/ship @u1 @u2* — Porcentaje de compatibilidad romántica al azar entre dos personas.

También puedes usarlo sin menciones en algunos casos; lo ideal es mencionar a dos usuarios.`,

  gay: `*/gay [@usuario]* — Medidor de porcentaje (broma).

Sin mención se aplica a ti. Solo para diversión en el grupo.`,

  dado: `*/dado* — Tira un dado del 1 al 6.`,

  moneda: `*/moneda* — Cara o cruz al azar.`,

  elegir: `*/elegir opción1 | opción2 | opción3* — El bot elige una al azar.

Ejemplo: /elegir pizza | hamburguesa | tacos
Separa las opciones con el carácter |`,

  link: `*/link* — Muestra el enlace de invitación del grupo.

El bot debe ser *administrador* del grupo.`,

  admins: `*/admins* — Lista a los administradores del grupo con mención.`,

  todos: `*/todos <mensaje>* — Menciona a todos los participantes.

Solo admins del grupo (o el dueño del bot).
Ejemplo: /todos Reunión en 10 minutos`,

  abrir: `*/abrir* — Abre el grupo para que todos puedan escribir.

Requiere que tú y el bot sean admins.`,

  cerrar: `*/cerrar* — Cierra el grupo: solo admins pueden escribir.

Requiere que tú y el bot sean admins.`,

  kick: `*/kick @usuario* — Expulsa a un miembro del grupo.

Requiere que tú y el bot sean admins.
No se puede expulsar al dueño del bot.`,

  filtro: `*/filtro on|off* — Activa o desactiva el filtro de groserías.

Detecta palabras ofensivas en español e inglés, también con tildes o caracteres raros (normalización).
Si está ON y alguien escribe una grosería, el bot intenta borrar el mensaje y avisa.
Solo admins del grupo o dueño del bot.`,

  spam: `*/spam on|off* — Anti-spam de mensajes y stickers repetidos.

Si alguien repite el mismo texto o el mismo sticker varias veces:
1. Alerta
2. Suspensión temporal (~30 s; el bot borra sus mensajes si es admin)
3. Expulsión si sigue

Solo admins del grupo o dueño del bot.`,

  banear: `*/banear on|off* — Cuando el anti-spam llega al límite, expulsa al usuario.

En WhatsApp la acción disponible es expulsar (remove). “Banear” marca la intención de castigo más severo.
Solo admins del grupo o dueño del bot.`,

  mod: `*/mod* — Muestra si en este grupo están activos:
• Filtro de groserías
• Anti-spam
• Banear al exceder

Útil para ver el estado rápido sin cambiar nada.`,

  estado: `*/estado* — Resumen de lo que está ON u OFF (global y de este grupo).

Incluye límite de stickers, privado, filtro, spam, etc.`,

  traducir: `*/traducir <idioma_origen> <idioma_destino> <texto>*

Ejemplo:
/traducir es en Hola, ¿cómo estás?
/traducir en es Hello world

Códigos comunes: es, en, pt, fr, it, de, ja, ko, zh…
Alias: /tr`,

  tr: 'Alias de /traducir. Ver */ayuda traducir*.',

  ayuda: `*/ayuda <comando>* — Explica un comando con detalle.

Ejemplos:
/ayuda s
/ayuda qr
/ayuda casarse
/ayuda filtro

Si no recuerdas el nombre exacto, escribe /ayuda y una parte del nombre.`,

  menu: `*/menu* — Menú por *categorías*.

Te muestra las secciones:
• /creacion · /herramientas · /vinculos
• /diversion · /comunidad · /seguridad

Desde ahí eliges la categoría que quieras ver.`,

  menuglobal: `*/menuglobal* · */menu-global* — Lista *completa* de todos los comandos del bot.

Listado global bien organizado por categorías.
También funciona: /menúglobal · /globalmenu · /menug`,

  creacion: `*/creacion* — Lista de comandos de stickers y media.`,
  herramientas: `*/herramientas* — Lista de comandos de utilidad.`,
  vinculos: `*/vinculos* — Lista de comandos de relaciones.`,
  diversion: `*/diversion* — Lista de comandos de juegos y diversión.`,
  comunidad: `*/comunidad* — Lista de comandos de grupo.`,
  seguridad: `*/seguridad* — Lista de comandos de moderación.`,

  'm-stickers': `*/m-stickers* — Alias de /creacion.`,
  'm-utilidad': `*/m-utilidad* — Alias de /herramientas.`,
  'm-relaciones': `*/m-relaciones* — Alias de /vinculos.`,
  'm-juegos': `*/m-juegos* — Alias de /diversion.`,
  'm-grupos': `*/m-grupos* — Alias de /comunidad.`,
  'm-mod': `*/m-mod* — Alias de /seguridad.`,

  ping: `*/ping* — Muestra la latencia del bot (solo dueño).`,

  uptime: `*/uptime* — Tiempo que lleva activo el bot (solo dueño).`,

  botinfo: `*/botinfo* — Información del sistema (solo dueño).`,

  owner: `*/owner* — Muestra los datos del dueño (solo dueño).`,

  say: `*/say <texto>* — El bot escribe tu mensaje (solo dueño).`,

  hidetag: `*/hidetag <texto>* — Menciona a todos sin mostrar la lista (solo dueño, en grupos).`,

  calc: `*/calc <expresión>* — Calculadora. Ej: /calc 2+2*5 (solo dueño).`,

  menuadmin: `*/menuadmin* — Menú de administrador (solo dueño del bot).

Límites, bot on/off por grupo, pack, avisos y herramientas del dueño.
También: /menua`,

  bot: `*/bot on|off* — Activa o desactiva el bot *en este grupo* (solo dueño).
También: /boton · /botoff`,

  grupos: `*/grupos* — Lista los grupos donde el bot está activado (solo dueño).`,

  privado: `*/privado on|off* — Permite o bloquea el uso de comandos en chat privado (solo dueño).`,

  creador: `*/creador* — Muestra el número del dueño configurado y datos del pack de stickers.`,

  vdmp3: `*/vdmp3* — Convierte un video a MP3.

Uso: responde a un video con /vdmp3.
Alias: /tomp3 · /mp3`,

  "s-a": `*/s-a* — Sticker animado con audio.

Responde a un *video* (o envíalo con /s-a en el caption).
El bot crea el sticker y envía el audio junto.

Alias del pack con sonido; /stmp4 puede recuperar el audio.`,

  grok: 'Easter egg 👀'
}

function normalizeKey(s) {
  return String(s || '').toLowerCase().replace(/^\//, '').trim()
}

async function handleHelp(cmd, msg, sock, jid, args, texto) {
  if (cmd === '/ayuda' || cmd === '/helpbot' || cmd === '/como') {
    const key = normalizeKey(args[1] || '')
    if (!key) {
      await sock.sendMessage(jid, {
        text: `🤖 *Mini guía del bot*\n\nPregúntame por un comando:\n• /ayuda s\n• /ayuda casarse\n• /ayuda traducir\n\nO usa:\n• */menu* → categorías\n• */menu-global* → lista completa`
      }, { quoted: msg })
      return true
    }
    const info = HELP_DB[key]
    if (!info) {
      // búsqueda parcial
      const found = Object.keys(HELP_DB).filter(k => k.includes(key) || key.includes(k))
      if (found.length) {
        await sock.sendMessage(jid, {
          text: `No encontré *${key}* exacto. ¿Quizá?\n` + found.map(f => `• /ayuda ${f}`).join('\n')
        }, { quoted: msg })
      } else {
        await sock.sendMessage(jid, {
          text: `No tengo info de *${key}*.\nPrueba /menu o /ayuda s`
        }, { quoted: msg })
      }
      return true
    }
    await sock.sendMessage(jid, { text: `📖 *Ayuda*\n\n${info}` }, { quoted: msg })
    return true
  }

  // Preguntas en lenguaje natural ligeras
  // OJO: /bot on|off lo maneja index.js — no interceptar esos casos
  const botSub = String(args[1] || '').toLowerCase()
  const isBotToggle = cmd === '/bot' && ['on', 'off', 'activado', 'apagado', '1', '0'].includes(botSub)
  if (!isBotToggle && (cmd === '/bot' || texto.toLowerCase().startsWith('como uso') || texto.toLowerCase().startsWith('cómo uso'))) {
    const q = texto.toLowerCase()
    let key = null
    for (const k of Object.keys(HELP_DB)) {
      if (q.includes(k) || q.includes('/' + k)) { key = k; break }
    }
    if (key && HELP_DB[key]) {
      await sock.sendMessage(jid, { text: `🤖 ${HELP_DB[key]}` }, { quoted: msg })
      return true
    }
    if (cmd === '/bot') {
      await sock.sendMessage(jid, {
        text: '🤖 Soy la guía del bot.\nUsa */ayuda <comando>* o */menu*.\n\nPara activar/desactivar en un grupo:\n• `/bot on`\n• `/bot off`'
      }, { quoted: msg })
      return true
    }
  }

  return false
}

module.exports = { handleHelp, HELP_DB }
