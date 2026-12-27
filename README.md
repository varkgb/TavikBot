# 🤖 TAVIK BOT MULTIFUNCIÓN

Bot de WhatsApp para **stickers con audio, descargas, juegos y administración de grupos**. Gratis y pensado para instalarse en **Termux**.

[📲 Instalación](#-instalación) · [⭐ Comandos](#-comandos-más-usados) · [🛠️ Soporte y precios](#️-soporte-y-precios) · [💖 Donar](#-apoya-el-proyecto) · [🎁 Sorteos](#-sorteos-mensuales-y-recompensas) · [🌐 Redes](#-redes-páginas-y-repositorios)

## ⚠️ Antes de empezar

**TAVIK no tiene un cooldown general entre todos los comandos por ahora.** Si muchas personas lo usan seguido, el bot puede ponerse lento y WhatsApp puede limitar la cuenta. Consulta el apartado desplegable sobre esta decisión antes de compartir el número del bot.

Usa un número destinado al bot, limita quién puede escribirle y apágalo con `/bot off` si hay spam. El límite de uso configurable ayuda con algunas conversiones, pero no garantiza que WhatsApp nunca restrinja la cuenta.

## Video Tutorial

https://github.com/user-attachments/assets/1cf9e501-3bc6-417d-98a5-cc02dd1c4507

<details>
<summary><b>¿Por qué TAVIK no tiene cooldown general? (toca para ver)</b></summary>

Por ahora decidí retirar el cooldown general porque durante su desarrollo estaba causando errores difíciles de identificar: a veces calculaba mal las esperas, no daba el resultado esperado o interfería con otros comandos.

Preferí dejar esa función en pausa antes que mantener una protección que no se comportaba de forma confiable. **No significa que el cooldown esté descartado definitivamente**: más adelante quiero volver a trabajar en él, probarlo por partes y comprobar que no afecte las demás funciones.

Mientras tanto, TAVIK conserva el límite configurable de uso para determinadas conversiones. Ese límite no equivale a un cooldown individual para todos los comandos y puede activarse o desactivarse con `/limite on` y `/limite off`.

</details>

---

## ⭐ Comandos más usados

| Comando | Qué hace |
|---|---|
| `/s` | Convierte una imagen/video a sticker |
| `/s <link>` | Convierte una imagen de link a sticker |
| `/s recortar`| Hace un sticker recortado en 1:1 |
| `/s-a` | Convierte un video con audio a sticker con audio. |
| `/s-a <link>` | Convierte un video de link a sticker con audio |
| `/s-a recortar` | Hace un sticker con audio recortado en 1:1 |
| `/cut` | Recorta un video/imagen a 1:1 |
| `/vdmp3` | Convierte un video a audio |
| `/tts <texto>` | Convierte texto a audio |
| `/version` o `/changelog` | Muestra la versión y novedades. |
| `/creador` | Muestra información del creador y del pack. |
| `/traducir` o `/tr` | Traduce un texto. |
| `/novios @usuario` | Crea una relación dentro del bot. |
| `/romper` | Termina la relación registrada. |
| `/casarse @usuario` | Envía una propuesta dentro del bot. |
| `/stimg` | Convierte en imagen un sticker al que respondas. |
| `/stmp4` | Intenta convertir en video un sticker al que respondas (beta). |
| `/vd <link>` o `/dl <link>` | Descarga contenido de enlaces compatibles y normaliza los videos a MP4. |
| `/tk`, `/ig`, `/fb`, `/yt`, `/x`, `/pin` | Descargas desde plataformas compatibles. |
| `/dl-a`, `/yt-a`, `/tk-a`, `/ig-a`, `/fb-a`, `/x-a`, `/pin-a` | Descarga solamente el audio del enlace. |
| `/as` | Combina un sticker con un audio al responder a los mensajes correspondientes. |
| `/qr <texto>` | Genera un código QR como sticker. |
| `/cancel` | Cancela una operación en curso cuando es posible. |
| `/clima <ciudad>` | Consulta el clima de una ciudad. |

Escribe `/menu` para ver las categorías o `/menuglobal` para la lista completa.

---

## 📋 Antes de instalar: revisa tu teléfono

| Android | Qué esperar |
|---|---|
| 6 o menor | No compatible con el Termux actual |
| 7 u 8 | Puede funcionar, hay que probar |
| 9 a 11 | Suele ser viable |
| 12 o más | Viable, pero puede cerrar Termux en segundo plano |

La marca y la memoria RAM también influyen. Con 2 GB o menos puede ir muy lento. No se puede garantizar el segundo plano en todos los teléfonos.

---

## 📲 Instalación

### 1. Instalar Termux y preparar el teléfono

Descarga Termux desde una fuente mantenida, como F-Droid o la página oficial de lanzamientos de GitHub. Evita la versión antigua de Google Play.

Abre Termux y ejecuta estos comandos:

```bash
pkg update && pkg upgrade -y
pkg install -y git nodejs-lts python ffmpeg
```

¿Para qué sirve cada paquete?

- `git`: descargar TAVIK y recibir actualizaciones.
- `nodejs-lts`: ejecutar el bot e instalar sus paquetes de Node.js. También incluye `npm`.
- `python`: ejecutar las funciones auxiliares de Python.
- `ffmpeg`: procesar y convertir archivos multimedia.

Estos son los paquetes principales. `nano` es opcional y solo lo necesitas si vas a editar manualmente `settings.json`. No necesitas instalar `yt-dlp` a menos que vayas a usar la función de descarga que lo requiere.

### 2. Descargar e instalar TAVIK

**Instalación completa para una instalación nueva.** Copia estos comandos en Termux, en el mismo orden:

```bash
git clone https://github.com/varkgb/TavikBot.git
cd TavikBot
npm install
pip install -r requirements.txt
bash start.sh
```

`git clone` descarga el proyecto, `cd TavikBot` entra en su carpeta y los dos comandos siguientes instalan las dependencias. El último comando inicia TAVIK, nota: cada vez que entres a la terminal y veas: ~$, en vez de: ~/TavikBot $, deberas escribir `cd TavikBot` o `cd ~/TavikBot`

No tienes que crear `settings.json` ni abrir `nano` durante la instalación. En el primer inicio, TAVIK te preguntará directamente en Termux los números que necesita y guardará las respuestas automáticamente.

Si ya tienes una carpeta llamada `TavikBot`, no vuelvas a clonar encima. Entra en la carpeta que ya existe y continúa desde ahí.

### 3. Configurar WhatsApp en el primer inicio

La primera vez que ejecutes `bash start.sh`, si todavía no existe la configuración, TAVIK te preguntará en Termux:

1. **Número del BOT:** escribe el número de WhatsApp que vas a vincular como cuenta del bot.
2. **¿El dueño es el mismo número? (s/n):** escribe `s` si tu número de propietario es el mismo que el del bot. Si es diferente, escribe `n`.
3. Si respondiste `n`, TAVIK te pedirá el **Número de DUEÑO**. Escribe el número que tendrá los permisos de propietario.

Introduce los números con el código del país, pero **sin el signo `+`, espacios ni guiones**. Ejemplo ficticio: `5550001234567`.

TAVIK guardará esos datos automáticamente en `settings.json`. Después mostrará el código de vinculación para conectar la cuenta de WhatsApp del bot. Sigue las indicaciones que aparezcan en Termux.

### 4. Cambiar un número más adelante

Si quieres vincular TAVIK con otro número de teléfono, utiliza el siguiente comando desde Termux:

```bash
cd ~/TavikBot && echo '{"PHONE_NUMBER":"","OWNERS":[]}' > settings.json && bash start.sh
```

Esto dejará vacíos los campos "PHONE_NUMBER" y "OWNERS". Al iniciar TAVIK, se solicitará nuevamente la configuración inicial y podrás introducir el nuevo número y realizar el proceso de vinculación mediante el código correspondiente.

Importante: No basta con escribir directamente otro número en "settings.json", ya que TAVIK podría continuar utilizando la sesión de WhatsApp que estaba vinculada anteriormente.

Este procedimiento permite volver a iniciar el proceso de vinculación sin tener que modificar manualmente el código del bot.

### 5. Iniciar TAVIK

Si ya completaste la configuración inicial, inicia el bot desde la carpeta `TavikBot` con:

```bash
bash start.sh
```

Si no estas en la carpeta ejecuta:

```bash
cd TavikBot && bash start.sh
```

El script comprueba los requisitos principales, consulta si hay actualizaciones, instala dependencias cuando hacen falta, revisa la sintaxis de los archivos y arranca el bot.

Mantén Termux abierto mientras quieras que el bot siga funcionando.

Para detenerlo, vuelve a la sesión donde está funcionando y pulsa `Ctrl + C`.

---

## 6. Comandos de Termux

Estos comandos se escriben en la terminal de Termux, no en WhatsApp.

| Comando | Para qué sirve |
|---|---|
| `pkg update && pkg upgrade -y` | Actualiza los paquetes de Termux. |
| `pkg install -y git nodejs-lts python ffmpeg` | Instala los requisitos principales. |
| `git clone https://github.com/varkgb/TavikBot.git` | Descarga TAVIK desde GitHub. |
| `cd TavikBot` | Entra en la carpeta del bot. |
| `npm install` | Instala las dependencias de Node.js. |
| `pip install -r requirements.txt` | Instala las dependencias de Python. |
| `nano settings.json` | Abre la configuración para cambiar números manualmente; no forma parte de la instalación inicial. |
| `bash start.sh` | Comprueba e inicia TAVIK. |
| `bash update.sh` | Ejecuta el actualizador manualmente. |
| `pwd` | Muestra la ruta de la carpeta actual. |
| `ls` | Muestra los archivos de la carpeta actual. |

### Plantillas para tu propia ruta

Si guardaste el proyecto en otra carpeta, cambia la ruta de ejemplo por la ubicación real:

```bash
cd "RUTA/COMPLETA/DE/TavikBot"
```

Para iniciar desde cualquier ubicación, puedes usar:

```bash
bash "RUTA/COMPLETA/DE/TavikBot/start.sh"
```

No escribas literalmente `RUTA/COMPLETA/DE`: reemplázalo por la ruta real de tu teléfono.

## 7. Herramientas opcionales

Instala estas herramientas solo si vas a utilizar la función correspondiente.

### yt-dlp para descargas y stickers desde enlaces

`yt-dlp` es necesario para las descargas de video desde enlaces: `/vd`, `/dl`, `/tk`, `/fb`, `/yt`, `/x`, `/pin` y `/s-a <link>` cuando la plataforma usa yt-dlp. Si solo utilizas el bot para convertir archivos que ya tienes en WhatsApp, puedes omitirlo. Instálalo así:

```bash
pkg install -y yt-dlp
```

Comprueba que quedó instalado:

```bash
yt-dlp --version
```

Si ya lo tienes y necesitas actualizarlo desde los paquetes de Termux:

```bash
pkg upgrade yt-dlp
```

No todos los sitios ni todos los enlaces son compatibles. La disponibilidad también puede cambiar según la página.

### FFmpeg

FFmpeg es un requisito principal del bot. `start.sh` comprueba que esté instalado. Para revisar su versión:

```bash
ffmpeg -version
```

Si no aparece, instálalo desde Termux:

```bash
pkg install -y ffmpeg
```

---

## 8. Actualizar TAVIK

La forma normal es volver a iniciar el bot:

```bash
bash start.sh
```

Durante el inicio, TAVIK consulta si hay una actualización disponible. El actualizador muestra las novedades y pregunta antes de aplicarlas.

También puedes ejecutar el actualizador directamente:

```bash
bash update.sh
```

Si cancelas la actualización, se conserva la versión instalada. Si el actualizador detecta cambios locales o un problema con Git, no fuerces la actualización ni borres archivos para intentar continuar.

`sync.sh` es una herramienta auxiliar del proyecto; no hace falta ejecutarla para iniciar ni para el uso normal del bot.

## 📱 Si el bot se detiene en segundo plano

1. Ve a **Ajustes > Apps > Termux > Batería** y permite la actividad en segundo plano (quita las restricciones).
2. Ejecuta `termux-wake-lock` en Termux antes de iniciar el bot.
3. Si Android pide permiso para procesos en segundo plano, acéptalo.
4. Agrega el widget de Termux a tu pantalla principal. En algunos teléfonos ayuda a mantenerlo activo.

El resultado depende de cada teléfono.

---

## 9. Errores frecuentes

### `command not found`

Falta un programa o Termux no lo encuentra. Instala el paquete que corresponda. Por ejemplo, si falta Git:

```bash
pkg install -y git
```

### `npm install` da error

Comprueba que estás dentro de la carpeta del proyecto:

```bash
pwd
ls
```

Debes ver `package.json`. Después vuelve a intentar:

```bash
npm install
```

### Error al instalar paquetes de Python

Comprueba que estás en la carpeta `TavikBot` y ejecuta:

```bash
pip install -r requirements.txt
```

### Error de FFmpeg

Comprueba si está disponible:

```bash
ffmpeg -version
```

Si no aparece, ejecuta:

```bash
pkg install -y ffmpeg
```

### Error con `/vd` o cualquier otro comando de descarga

Comprueba yt-dlp:

```bash
yt-dlp --version
```

Si el comando no existe, instala `yt-dlp`. Si está instalado, actualízalo y comprueba que el enlace sea compatible.

### TAVIK dice que ya está ejecutándose

Comprueba si tienes otra sesión del bot abierta. No inicies varias instancias a la vez. Si Termux se cerró inesperadamente, primero comprueba que el proceso anterior haya terminado; no borres archivos de bloqueo o sesión sin revisar el mensaje.

### El actualizador informa de un conflicto

Lee el mensaje completo. No uses `git reset --hard`, `git clean` ni `git push --force` como solución rápida: podrías perder cambios o archivos. Conserva el mensaje de error y pide ayuda sin compartir números, códigos ni archivos privados.

---

## ⚙️ Rendimiento y límites

<details>
<summary><b>¿De qué depende la velocidad de TAVIK? (toca para ver)</b></summary>

TAVIK procesa las imágenes, los videos y el audio en el mismo teléfono o computadora donde está instalado. Por eso, el tiempo depende del procesador, la memoria disponible, el estado de Termux y el tamaño del archivo.

- Las imágenes suelen procesarse más rápido que los videos.
- Los videos requieren conversión con FFmpeg; los stickers con audio también necesitan extraer y preparar el sonido.
- Las descargas desde enlaces dependen además de la conexión y de que el sitio permita obtener el contenido.
- Si un archivo es demasiado grande para el límite de WhatsApp, TAVIK intenta reducir la calidad y el tamaño del sticker. Si no logra respetar el límite, debe avisar en lugar de enviar un archivo que probablemente no funcione.

</details>

<details>
<summary><b>¿Por qué un sticker puede perder calidad? (toca para ver)</b></summary>

WhatsApp impone límites al tamaño de los stickers. Para mantener el archivo dentro de ese límite, TAVIK puede reducir la resolución, los cuadros por segundo o la calidad de compresión. Los videos largos o con mucho movimiento suelen necesitar más compresión.

En los stickers con audio, el audio y la imagen se preparan por separado para formar el mensaje compatible. La compresión visual no debe eliminar ni acortar el audio original.

</details>

---

## 🆘 Antes de pedir ayuda

Entra a la carpeta con `cd ~/TavikBot`, ejecuta el comando según tu error y vuelve a iniciar con `bash start.sh`.

| Si falla | Ejecuta |
|---|---|
| Descargas (yt-dlp): instala o actualiza | `pip install -U yt-dlp` |
| `npm install` o falta un módulo de Node.js | `npm install` |
| FFmpeg | `pkg install -y ffmpeg` |
| Git, Node.js o Python | `pkg install -y (nombre)` con `git`, `nodejs-lts` o `python` |

Cambia `(nombre)` por el paquete, **sin los paréntesis**.

Si una actualización falla y el actualizador ofrece volver a la versión anterior, acepta.

**¿Sigue fallando?** Envía marca, modelo y versión de Android, el comando que usaste, la versión del bot y una captura del error sin números ni códigos visibles.

---

## 👑 Comandos del dueño

| Comando | Qué hace |
|---|---|
| `/bot on` · `/bot off` | Activa o apaga el bot en un grupo (viene apagado). |
| `/grupos` | Muestra los grupos donde está activado. |
| `/privado on` · `/privado off` | Permite o bloquea que otros lo usen por privado. |
| `/name-bot <nombre>` | Cambia el nombre que aparece en los menús. |
| `/stname "Pack" "Autor"` | Cambia el nombre y autor de los stickers. |
| `/say <texto>` | El bot escribe tu mensaje. |
| `/hidetag <texto>` | Menciona a todo el grupo de forma oculta. |
| `/ping` · `/uptime` · `/botinfo` | Estado del bot. |
| `/calc <expresión>` · `/owner` | Calculadora y datos del dueño. |

La lista completa está en `/menuadmin`.

---

## 🛠️ Soporte y precios

El bot es **gratis** y puedes instalarlo siguiendo esta guía. Si prefieres que te ayude personalmente:

| Servicio | Precio (USD) |
|---|---|
| Dudas rápidas | Gratis |
| Arreglar un problema conocido (ej. se detiene en segundo plano) | $1 |
| Instalación completa, explicada desde cero | $5 ($2.50 al iniciar + $2.50 al cierre) |

Escríbeme por [X](https://x.com/Varkgb) y cuéntame el problema. El flujo antes de cobrar es:

1. Confirmar si deseas soporte puntual o instalación completa.
2. Revisar el error exacto y las especificaciones del teléfono (marca/modelo, RAM y versión de Android) para validar compatibilidad.
3. En instalaciones completas, pedir **$2.50** al iniciar y los últimos **$2.50** tras mostrar un video de verificación (con datos sensibles tapados) antes del cierre final.

Si no logro solucionar el error o no se completa la instalación, no se cobra (o se reembolsa el tramo inicial al origen correspondiente).

🔒 Nunca te pediré códigos de vinculación, contraseñas ni archivos de sesión.

---

## 💖 Apoya el proyecto

TAVIK es gratis. Las donaciones ayudarán a conseguir una **laptop y un servidor** para seguir mejorándolo.

Las donaciones son voluntarias y **no se publican datos bancarios ni cédulas en este repositorio**. Si quieres apoyar, escríbeme por [X](https://x.com/Varkgb) para coordinar por mensaje directo.

<!-- Cuando tengas un enlace público opcional: quita estas marcas de comentario y cambia TU_ENLACE.
[![Donar](https://img.shields.io/badge/Donar-Apoyar%20TAVIK-ff5f5f?style=for-the-badge)](TU_ENLACE)
-->

---

## 🎁 Sorteos mensuales y recompensas

- **Sorteo mensual:** Cada mes se sortean entre **1 y 3 accesos gratuitos** a la versión más reciente de la IA disponible entre los miembros de la comunidad.
- **Apoyo constante:** Quienes realicen donaciones importantes o recurrentes pueden recibir acceso de cortesía a la versión activa de la IA (y renovaciones de acceso mientras continúen apoyando el proyecto).
- Actualmente no de encuentra disponible la IA.

---

## ⚖️ Uso responsable

- Los juegos como `/iq`, `/feo` o `/insultar` son **bromas**. Úsalos con respeto: **lo haces bajo tu propio riesgo** y el creador no se hace responsable del mal uso.
- Descarga solo contenido que tengas permiso de usar.
- No publiques `settings.json`, códigos de vinculación ni carpetas de sesión.
- Respeta las normas de WhatsApp y las leyes de tu país.

---

## 👥 Equipo del proyecto

TAVIK tiene un propietario principal y personas que colaboran en tareas técnicas y de comunidad. Los roles, responsabilidades y contactos públicos están organizados en la carpeta [`TEAM`](TEAM/README.md).

- **Propietario y desarrollador principal:** Varkgb · [GitHub](https://github.com/varkgb)
- **Colaborador y apoyo de comunidad:** EASY · [X](https://x.com/easygbst)

Los reportes de errores y las consultas de la comunidad pueden ser recibidos por el colaborador encargado; los cambios técnicos importantes se coordinan con el propietario del proyecto.

---

## 🌐 Redes, páginas y repositorios

**Redes:** [GitHub](https://github.com/varkgb) · [YouTube](https://youtube.com/@varkgbs) · [X](https://x.com/Varkgb)

| Proyecto | Página | Repositorio |
|---|---|---|
| TavikBot | https://varkgb.github.io/TavikBot | https://github.com/varkgb/TavikBot |
---

## 📜 Licencia

TAVIK es un proyecto creado originalmente por su autor y distribuido bajo la licencia PolyForm Noncommercial License 1.0.0.

Queremos que la comunidad tenga libertad para explorar, aprender y contribuir al crecimiento del proyecto.

¿Qué puedes hacer?

- Copiar y utilizar TAVIK.
- Modificar sus comandos y funcionalidades.
- Personalizar el código a tu gusto.
- Crear versiones derivadas.
- Compartir tus modificaciones públicamente y de forma gratuita.

¿Qué no está permitido?

- Vender TAVIK, sus versiones derivadas o usarlo con fines comerciales sin autorización.
- Presentar el proyecto original como si fuera de tu propia creación.
- Eliminar los avisos de derechos de autor y licencia.
- Cambiar la licencia del código original para apropiarte de sus derechos.

Reconocimiento

Si creas una versión modificada, puedes reconocer tu trabajo como autor de tus propias modificaciones, pero debes mantener el reconocimiento de TAVIK como proyecto original.

El objetivo de TAVIK es crecer junto a su comunidad, no limitar la creatividad de quienes quieran mejorarlo.

Para conocer todas las condiciones legales, consulta el archivo "LICENSE" incluido en este repositorio.

--- 

**TAVIK BOT**  
Repositorio: https://github.com/varkgb/TavikBot
