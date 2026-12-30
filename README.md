# 🤖 TAVIK BOT

**Un bot gratis para WhatsApp que se instala en tu celular Android.** Crea stickers (también con audio), descarga videos, tiene juegos y ayuda a administrar grupos.

No necesitas saber programar: solo **copiar, pegar y esperar**.

[📲 Instalar](#-instalación) · [⭐ Comandos](#-comandos) · [🆘 Ayuda](#-algo-salió-mal) · [🛠️ Soporte](#️-soporte-y-precios)

## 🎬 Video tutorial

https://github.com/user-attachments/assets/1cf9e501-3bc6-417d-98a5-cc02dd1c4507

---

Si no entendiste el tutorial también esta la instalación aqui abajo


## ✅ Antes de empezar

Necesitas:

- Un celular con **Android 7 o más nuevo**.
- **Internet**.
- Un **número de WhatsApp solo para el bot** (recomendado).

<details>
<summary><b>📱 ¿Mi celular sirve? (toca para ver)</b></summary>

| Tu Android | Qué esperar |
|---|---|
| 6 o menor | No funciona |
| 7 u 8 | Puede funcionar, hay que probar |
| 9 a 11 | Normalmente funciona |
| 12 o más | Funciona, pero Android puede cerrarlo al salir de la app |

Con 2 GB de RAM o menos puede ir muy lento. La marca del celular también influye.

</details>

> ⚠️ **Cuida tu cuenta:** si muchas personas usan el bot muy seguido, puede ponerse lento y **WhatsApp puede limitar el número**. No lo compartas con demasiada gente y apágalo con `/bot off` si hay spam.

---

## 📲 Instalación

Haz los pasos **en orden**.

### Paso 1: Instala Termux

Termux es la app donde vivirá el bot. Puedes descargarla desde **F-Droid**, su **página oficial en GitHub** o **Google Play**.

📌 La de Google Play es una versión distinta y puede comportarse diferente. Si tu celular no la ofrece o algo falla, usa la de F-Droid.

### Paso 2: Prepara Termux

Abre Termux, copia esto, pégalo y presiona **Enter**:

```bash
pkg update && pkg upgrade -y
pkg install -y git nodejs-lts python ffmpeg yt-dlp
```

⏳ Puede tardar varios minutos. Espera hasta que vuelva a aparecer `~ $`.

### Paso 3: Descarga e inicia el bot

Copia y pega:

```bash
git clone https://github.com/varkgb/TavikBot.git
cd TavikBot
npm install
pip install -r requirements.txt
bash start.sh
```

### Paso 4: Conecta tu WhatsApp

El bot te hará estas preguntas:

1. **Número del bot:** el número que usará el bot.
2. **¿El dueño es el mismo número? (s/n):** escribe `s` para sí o `n` para no.
3. **Número del dueño:** solo aparece si respondiste `n`. Es tu número personal.

📌 Escribe el número con código de país, **sin `+`, espacios ni guiones**. Ejemplo: `5550001234567`

Después aparecerá un **código de vinculación**. Sigue las indicaciones de la pantalla para conectarlo en WhatsApp.

🎉 **¡Listo!** Escribe `/menu` en WhatsApp. En los grupos el bot viene apagado: actívalo con `/bot on`.

---

## 🔁 El día a día

**Encender el bot:**

```bash
cd ~/TavikBot && bash start.sh
```

**Apagarlo:** en Termux, presiona `CTRL` y luego `C`.

**Actualizarlo:** al encenderlo te avisa si hay una versión nueva y pregunta antes de instalarla.

<details>
<summary><b>😴 El bot se apaga solo cuando salgo de Termux</b></summary>

1. Ve a **Ajustes → Apps → Termux → Batería** y quita las restricciones.
2. Antes de encender el bot, escribe `termux-wake-lock` en Termux.
3. Si Android pide permiso para funcionar en segundo plano, acéptalo.
4. Agrega el widget de Termux a tu pantalla principal.

El resultado depende de cada celular.

</details>

<details>
<summary><b>📞 Quiero cambiar el número</b></summary>

```bash
cd ~/TavikBot && echo '{"PHONE_NUMBER":"","OWNERS":[]}' > settings.json && bash start.sh
```

El bot volverá a preguntarte los números. No basta con editar `settings.json` a mano, porque podría seguir conectada la sesión anterior.

</details>

---

## ⭐ Comandos

Estos se escriben **en WhatsApp**. Usa `/menu` para ver las categorías o `/menuglobal` para verlos todos.

### 🖼️ Stickers

| Escribe | Qué hace |
|---|---|
| `/s` | Imagen o video → sticker |
| `/s-a` | Video → sticker con audio |
| `/s recortar` · `/s-a recortar` | Sticker cuadrado |
| `/s <link>` · `/s-a <link>` | Sticker desde un enlace |
| `/stimg` | Sticker → imagen (responde al sticker) |
| `/stmp4` | Sticker → video (en pruebas) |
| `/as` | Une un sticker con un audio (respondiendo a los mensajes) |
| `/qr <texto>` | Código QR en sticker |

### ⬇️ Descargas

| Escribe | Qué hace |
|---|---|
| `/dl <link>` o `/vd <link>` | Descarga un video |
| `/tk` `/ig` `/fb` `/yt` `/x` `/pin` | Descarga de esa red social |
| `/dl-a` `/yt-a` `/tk-a` `/ig-a` `/fb-a` `/x-a` `/pin-a` | Descarga solo el audio |

No todos los enlaces funcionan.

<details>
<summary><b>🧰 Más comandos (audio, diversión y utilidades)</b></summary>

| Escribe | Qué hace |
|---|---|
| `/vdmp3` | Video → audio |
| `/tts <texto>` | Texto → voz |
| `/cut` | Recorta imagen o video en cuadrado |
| `/traducir` o `/tr` | Traduce un texto |
| `/clima <ciudad>` | Muestra el clima |
| `/novios @usuario` | Crea una relación en el bot |
| `/casarse @usuario` | Envía una propuesta en el bot |
| `/romper` | Termina la relación |
| `/version` o `/changelog` | Versión y novedades |
| `/creador` | Información del creador |
| `/cancel` | Cancela lo que está haciendo, si es posible |

</details>

<details>
<summary><b>👑 Comandos del dueño</b></summary>

| Escribe | Qué hace |
|---|---|
| `/bot on` · `/bot off` | Enciende o apaga el bot en un grupo |
| `/grupos` | Grupos donde está activo |
| `/privado on` · `/privado off` | Permite o bloquea el uso por privado |
| `/limite on` · `/limite off` | Límite de uso en algunas conversiones |
| `/name-bot <nombre>` | Cambia el nombre del menú |
| `/stname "Pack" "Autor"` | Cambia nombre y autor de los stickers |
| `/say <texto>` | El bot escribe tu mensaje |
| `/hidetag <texto>` | Menciona a todo el grupo de forma oculta |
| `/ping` · `/uptime` · `/botinfo` | Estado del bot |
| `/calc <cuenta>` · `/owner` | Calculadora y datos del dueño |

La lista completa está en `/menuadmin`.

</details>

---

## 🆘 Algo salió mal

Primero entra en la carpeta del bot con `cd ~/TavikBot`. Luego busca tu problema:

| Problema | Qué hacer |
|---|---|
| `command not found` | Repite el **Paso 2** |
| Falla `npm install` o falta un módulo | `npm install` |
| Error de Python | `pip install -r requirements.txt` |
| Error de FFmpeg | `pkg install -y ffmpeg` |
| No descarga videos | `pkg install -y yt-dlp` y luego `pkg upgrade -y yt-dlp` |
| Dice que ya se está ejecutando | Cierra la otra sesión del bot antes de abrir una nueva |
| La actualización da conflicto | No borres nada; guarda el mensaje y pide ayuda |

Después enciéndelo otra vez con `bash start.sh`. Si una actualización falla y te ofrece volver a la versión anterior, acepta.

**¿Sigue fallando?** Envíame por [X](https://x.com/Varkgb): marca y modelo del celular, versión de Android, versión del bot, el comando que usaste y una captura **sin números ni códigos visibles**.

---

## ❓ Preguntas frecuentes

<details>
<summary><b>¿Por qué a veces tarda?</b></summary>

Todo se procesa en tu propio celular. Depende de su potencia, tu internet y el tamaño del archivo. Los videos tardan más que las imágenes.

</details>

<details>
<summary><b>¿Por qué el sticker pierde calidad?</b></summary>

WhatsApp limita el peso de los stickers, así que TAVIK reduce la calidad para que quepan. Pasa más con videos largos o con mucho movimiento. El audio no se acorta.

</details>

<details>
<summary><b>¿Por qué no hay espera obligatoria entre comandos?</b></summary>

El sistema de espera (*cooldown*) daba errores, así que lo pausé. Quiero volver a trabajar en él más adelante. Mientras tanto existe `/limite on` para algunas conversiones, pero no protege todos los comandos ni garantiza que WhatsApp no limite la cuenta.

</details>

---

## 🛠️ Soporte y precios

El bot es **gratis**. Si prefieres ayuda personal:

| Servicio | Precio (USD) |
|---|---|
| Dudas rápidas | Gratis |
| Arreglar un problema conocido | $1 |
| Instalación completa desde cero | $5 ($2.50 al iniciar y $2.50 al terminar) |

Escríbeme por [X](https://x.com/Varkgb). Antes de cobrar:

1. Confirmamos qué ayuda necesitas.
2. Reviso el error y tu celular (modelo, RAM y Android) para ver si es compatible.
3. En la instalación completa, el segundo pago es después de un video que muestre que funciona (con datos privados tapados).

Si no logro solucionarlo, no pagas (o te devuelvo el primer pago).

🔒 **Nunca te pediré códigos de vinculación, contraseñas ni archivos de sesión.**

---

## ⚖️ Uso responsable

- Juegos como `/iq`, `/feo` o `/insultar` son **bromas**. Úsalos con respeto y bajo tu propio riesgo; el creador no se hace responsable del mal uso.
- Descarga solo contenido que tengas permiso de usar.
- No compartas `settings.json`, códigos de vinculación ni carpetas de sesión.
- Respeta las normas de WhatsApp y las leyes de tu país.

---

## 💖 Apoya el proyecto

Las donaciones son voluntarias y ayudan a conseguir una **laptop y un servidor** para mejorar TAVIK. Escríbeme por [X](https://x.com/Varkgb).

<!-- Cuando tengas un enlace público: quita estas marcas y cambia TU_ENLACE.
[![Donar](https://img.shields.io/badge/Donar-Apoyar%20TAVIK-ff5f5f?style=for-the-badge)](TU_ENLACE)
-->

<details>
<summary><b>🎁 Sorteos y recompensas</b></summary>

> La IA **no está disponible actualmente**.

- **Sorteo mensual:** entre 1 y 3 accesos gratis a la versión más reciente de la IA disponible, para miembros de la comunidad.
- **Apoyo constante:** quienes donen montos importantes o de forma recurrente pueden recibir acceso de cortesía, renovable mientras sigan apoyando.

</details>

---

## 👥 Equipo y redes

- **Creador y desarrollador:** Varkgb · [GitHub](https://github.com/varkgb) · [YouTube](https://youtube.com/@varkgbs) · [X](https://x.com/Varkgb)
- **Colaborador de comunidad:** EASY · [X](https://x.com/easygbst)

Más sobre los roles en [`TEAM`](TEAM/README.md). Página del proyecto: https://varkgb.github.io/TavikBot

---

## 📜 Licencia

TAVIK usa la licencia **PolyForm Noncommercial 1.0.0**.

✅ Puedes usarlo, modificarlo, crear tus versiones y compartirlas gratis.

❌ No puedes venderlo ni usarlo comercialmente sin autorización, presentarlo como creación tuya, quitar los avisos de autor y licencia, ni cambiar la licencia del código original.

Si haces una versión modificada, puedes firmar tus cambios, pero debes reconocer a TAVIK como el proyecto original. Las condiciones completas están en el archivo [`LICENSE`](LICENSE).
