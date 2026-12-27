'use strict';

/**
 * TavikBot · Stickers con sonido (por TAVIK)
 */

const fs = require('fs');
const path = require('path');
const { Image } = require('node-webpmux');
const baileys = require('@whiskeysockets/baileys');
const { unwrapMessage } = require('./messages');

async function loadBaileys() {
  // El bot TAVIK ya carga Baileys por CJS; devolvemos el mismo módulo.
  return baileys;
}

const SOUND_STICKER_FIELD = 134;
const FUTURE_PROOF_MESSAGE_FIELD = 1;
const STICKER_FIELD = 26;
const STICKER_AUDIO_FIELD = 26;
const STICKER_PREMIUM_FIELD = 24;
const CONTEXT_INFO_FIELD = 17;
const MEDIA_DOMAIN_INFO_FIELD = 74;
const MEDIA_KEY_DOMAIN_E2EE_CHAT = 1;

const NON_CONTENT_KEYS = new Set(['messageContextInfo', 'senderKeyDistributionMessage']);

function readVarint(buf, pos) {
  let value = 0;
  let mult = 1;
  for (let i = 0; i < 10; i++) {
    if (pos >= buf.length) throw new RangeError('varint truncado');
    const b = buf[pos++];
    value += (b & 0x7f) * mult;
    if (b < 0x80) return [value, pos];
    mult *= 128;
  }
  throw new RangeError('varint demasiado largo');
}

function findField(buf, field) {
  let pos = 0;
  while (pos < buf.length) {
    let tag;
    [tag, pos] = readVarint(buf, pos);
    const num = Math.floor(tag / 8);
    const wire = tag & 7;
    if (wire === 0) {
      [, pos] = readVarint(buf, pos);
    } else if (wire === 1) {
      pos += 8;
    } else if (wire === 5) {
      pos += 4;
    } else if (wire === 2) {
      let len;
      [len, pos] = readVarint(buf, pos);
      if (pos + len > buf.length) throw new RangeError('campo truncado');
      if (num === field) return buf.subarray(pos, pos + len);
      pos += len;
    } else {
      return null;
    }
  }
  return null;
}

function isEmpty(msg) {
  for (const k of Object.keys(msg)) {
    if (!NON_CONTENT_KEYS.has(k) && msg[k] != null) return false;
  }
  return true;
}

let installed = false;

function installSoundStickerSupport(proto, logger) {
  if (installed || !proto?.Message?.decode) return;
  installed = true;

  const Message = proto.Message;
  const AudioMessage = proto.Message.AudioMessage;
  const originalDecode = Message.decode.bind(Message);

  Message.decode = function decode(reader, length) {
    let raw;
    if (reader instanceof Uint8Array) {
      raw = reader;
    } else if (reader && reader.buf) {
      const end = length === undefined ? reader.len : reader.pos + length;
      raw = reader.buf.subarray(reader.pos, end);
    }

    const msg = originalDecode(reader, length);
    if (!raw || !isEmpty(msg)) return msg;

    try {
      const wrapper = findField(raw, SOUND_STICKER_FIELD);
      if (!wrapper) return msg;
      const innerBytes = findField(wrapper, FUTURE_PROOF_MESSAGE_FIELD);
      if (!innerBytes) return msg;

      const inner = originalDecode(innerBytes);
      if (inner.stickerMessage) {
        const stickerBytes = findField(innerBytes, STICKER_FIELD);
        const audioBytes = stickerBytes && findField(stickerBytes, STICKER_AUDIO_FIELD);
        if (audioBytes) inner.stickerMessage.audioMessage = AudioMessage.decode(audioBytes);
      }

      for (const k of Object.keys(inner)) {
        if (inner[k] != null && msg[k] == null) msg[k] = inner[k];
      }
    } catch (e) {
      logger?.warn?.(`[TavikBot:sonido] No se pudo leer el sticker con sonido: ${e.message}`);
    }
    return msg;
  };

  const StickerMessage = proto.Message.StickerMessage;
  const originalStickerDecode = StickerMessage.decode.bind(StickerMessage);
  StickerMessage.decode = function decode(reader, length, ...rest) {
    let raw;
    if (reader instanceof Uint8Array) {
      raw = reader;
    } else if (reader && reader.buf) {
      const end = length === undefined ? reader.len : reader.pos + length;
      raw = reader.buf.subarray(reader.pos, end);
    }

    const sticker = originalStickerDecode(reader, length, ...rest);
    if (!raw || sticker.audioMessage) return sticker;
    try {
      const audioBytes = findField(raw, STICKER_AUDIO_FIELD);
      if (audioBytes) sticker.audioMessage = AudioMessage.decode(audioBytes);
    } catch (e) {
      logger?.warn?.(`[TavikBot:sonido] No se pudo leer el audio del sticker: ${e.message}`);
    }
    return sticker;
  };

  installEncode(proto);
}

const hasOwn = (o, k) => o != null && o[k] != null && Object.prototype.hasOwnProperty.call(o, k);

function installEncode(proto) {
  const { Message } = proto;
  const { StickerMessage, AudioMessage, FutureProofMessage } = Message;

  if (!('audioMessage' in StickerMessage.prototype)) {
    const encodeSticker = StickerMessage.encode.bind(StickerMessage);
    StickerMessage.encode = function encode(m, w) {
      w = encodeSticker(m, w);

      if (hasOwn(m, 'premium')) w.uint32(STICKER_PREMIUM_FIELD * 8 + 0).int32(m.premium);
      if (hasOwn(m, 'audioMessage')) {
        const audio = m.audioMessage;
        AudioMessage.encode(audio, w.uint32(STICKER_AUDIO_FIELD * 8 + 2).fork());

        if (audio.mediaKey && !hasOwn(audio, 'contextInfo')) {
          w.uint32(CONTEXT_INFO_FIELD * 8 + 2).fork()
            .uint32(MEDIA_DOMAIN_INFO_FIELD * 8 + 2).fork()
            .uint32(1 * 8 + 0).int32(MEDIA_KEY_DOMAIN_E2EE_CHAT)
            .uint32(2 * 8 + 2).bytes(audio.mediaKey)
            .ldelim()
            .ldelim();
        }
        w.ldelim();
      }
      return w;
    };
  }

  if (!('audioStickerMessage' in Message.prototype)) {
    const encodeMessage = Message.encode.bind(Message);
    Message.encode = function encode(m, w) {
      w = encodeMessage(m, w);
      if (hasOwn(m, 'audioStickerMessage')) {
        const field = w.uint32(SOUND_STICKER_FIELD * 8 + 2);

        if (m.audioStickerMessage instanceof Uint8Array) field.bytes(m.audioStickerMessage);
        else FutureProofMessage.encode(m.audioStickerMessage, field.fork()).ldelim();
      }
      return w;
    };
  }
}

/** Waveform simple (64 barras 0-100) que WhatsApp espera en stickers con sonido. */
function buildWaveform(audioBuf, bars = 64) {
  const out = new Uint8Array(bars);
  if (!audioBuf || !audioBuf.length) {
    for (let i = 0; i < bars; i++) out[i] = 20 + (i % 50);
    return out;
  }
  const step = Math.max(1, Math.floor(audioBuf.length / bars));
  for (let i = 0; i < bars; i++) {
    let peak = 0;
    const start = i * step;
    const end = Math.min(audioBuf.length, start + step);
    for (let j = start; j < end; j += 8) {
      const v = audioBuf[j] || 0;
      if (v > peak) peak = v;
    }
    out[i] = Math.max(5, Math.min(100, Math.floor((peak / 255) * 100)));
  }
  return out;
}

async function sendSoundSticker(sock, jid, { sticker, audio, seconds, waveform }, options = {}) {
  const { generateWAMessageContent, generateWAMessageFromContent, prepareWAMessageMedia } = await loadBaileys();
  const upload = sock.waUploadToServer;
  const image = new Image();
  await image.load(sticker);

  const audioBuf = Buffer.isBuffer(audio) ? audio : Buffer.from(audio || []);
  if (audioBuf.length < 200) {
    throw new Error('Audio vacío o demasiado corto para sticker con sonido');
  }
  // Cabecera OGG obligatoria
  if (audioBuf.subarray(0, 4).toString() !== 'OggS') {
    throw new Error('El audio no es OGG/Opus válido');
  }

  // Subir desde archivo temporal: Baileys maneja mejor el mimetype así
  const tmpOgg = path.join(require('os').tmpdir(), `snd_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.ogg`);
  fs.writeFileSync(tmpOgg, audioBuf);

  let prepared;
  try {
    const [stickerContent, prep] = await Promise.all([
      generateWAMessageContent(
        { sticker, width: image.width, height: image.height, isAnimated: !!image.hasAnim },
        { upload }
      ),
      prepareWAMessageMedia(
        { audio: { url: tmpOgg }, mimetype: 'audio/ogg; codecs=opus', ptt: false },
        { upload }
      ),
    ]);
    prepared = { stickerContent, prep };
  } finally {
    try { fs.unlinkSync(tmpOgg); } catch (_) {}
  }

  const audioMessage = prepared.prep.audioMessage || prepared.prep;
  if (!audioMessage || !audioMessage.mediaKey) {
    throw new Error('No se pudo subir el audio del sticker');
  }

  const secs = Math.max(1, Math.min(30, Math.round(Number(seconds) || 1)));
  audioMessage.seconds = secs;
  audioMessage.ptt = false;
  audioMessage.mimetype = 'audio/ogg; codecs=opus';
  // Waveform como Buffer (WhatsApp lo espera así)
  const wave = waveform || buildWaveform(audioBuf);
  audioMessage.waveform = Buffer.isBuffer(wave) ? wave : Buffer.from(wave);

  const built = generateWAMessageFromContent(jid, prepared.stickerContent, {
    userJid: sock.user?.id,
    quoted: options.quoted,
  });
  const { stickerMessage, messageContextInfo } = built.message;
  stickerMessage.audioMessage = audioMessage;

  stickerMessage.stickerSentTs = Date.now();
  stickerMessage.isAvatar = false;
  stickerMessage.isAiSticker = false;
  stickerMessage.isLottie = false;
  stickerMessage.premium = 0;

  const content = Object.create({ stickerMessage });
  content.audioStickerMessage = { message: { stickerMessage } };
  if (messageContextInfo) content.messageContextInfo = messageContextInfo;

  await sock.relayMessage(jid, content, { messageId: built.key.id });
  built.message = { stickerMessage };
  keepTavikSound(built.key.id, audioMessage);
  return built;
}

// ── Archivo de sonidos de TavikBot: un fichero protobuf por sticker ──
const SOUND_DIR = path.join(__dirname, '..', '..', 'tavik_sonidos');
const SOUND_DIR_LIMIT = 300;

// El nombre es un hash del ID, así un ID raro nunca se convierte en ruta.
function soundPathFor(messageId) {
  const digest = require('crypto').createHash('sha256').update(String(messageId)).digest('hex');
  return path.join(SOUND_DIR, `${digest}.tvk`);
}

function trimSoundDir() {
  const files = fs.readdirSync(SOUND_DIR)
    .filter((name) => name.endsWith('.tvk'))
    .map((name) => path.join(SOUND_DIR, name))
    .map((file) => ({ file, time: fs.statSync(file).mtimeMs }))
    .sort((x, y) => y.time - x.time);
  for (const { file } of files.slice(SOUND_DIR_LIMIT)) fs.unlinkSync(file);
}

function keepTavikSound(messageId, audioMessage) {
  if (!messageId || !audioMessage?.mediaKey) return;
  try {
    const bytes = baileys.proto.Message.AudioMessage.encode(audioMessage).finish();
    fs.mkdirSync(SOUND_DIR, { recursive: true, mode: 0o700 });
    // Contiene la clave del audio: solo el dueño puede leerlo.
    fs.writeFileSync(soundPathFor(messageId), bytes, { mode: 0o600 });
    trimSoundDir();
  } catch (error) {
    console.warn('[TavikBot:sonido] No se pudo guardar el audio:', error.message);
  }
}

function rememberSoundSticker(incoming) {
  const audio = unwrapMessage(incoming?.message)?.stickerMessage?.audioMessage;
  if (audio) keepTavikSound(incoming.key?.id, audio);
}

function findSoundStickerAudio(messageId) {
  if (!messageId) return null;
  try {
    return baileys.proto.Message.AudioMessage.decode(fs.readFileSync(soundPathFor(messageId)));
  } catch (error) {
    if (error.code !== 'ENOENT') console.warn('[TavikBot:sonido] No se pudo leer el audio:', error.message);
    return null;
  }
}

// Convierte una sola vez el soundStickers.json de versiones anteriores.
function migrateOldSounds() {
  const oldFile = path.join(__dirname, '..', '..', 'soundStickers.json');
  if (!fs.existsSync(oldFile)) return;
  try {
    for (const [id, entry] of Object.entries(JSON.parse(fs.readFileSync(oldFile, 'utf8')))) {
      for (const key of ['mediaKey', 'fileSha256', 'fileEncSha256', 'waveform']) {
        if (typeof entry[key] === 'string') entry[key] = Buffer.from(entry[key], 'base64');
      }
      keepTavikSound(id, entry);
    }
    fs.renameSync(oldFile, `${oldFile}.migrado`);
  } catch (error) {
    console.warn('[TavikBot:sonido] No se pudieron convertir los audios antiguos:', error.message);
  }
}

migrateOldSounds();

module.exports = { installSoundStickerSupport, sendSoundSticker, rememberSoundSticker, findSoundStickerAudio };
