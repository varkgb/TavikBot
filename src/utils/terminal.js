'use strict'
// Colorea la consola de Termux: rojo = error, amarillo = aviso, cyan = info.
const util = require('util')
const RESET = '\x1b[0m'
// Volcados internos de sesiones de WhatsApp que solo ensucian la pantalla
const NOISE = /^(Closing session|Closing open session|Opening session|Removing old closed session|Session already)/

for (const [name, color] of [['log', ''], ['info', '\x1b[36m'], ['warn', '\x1b[33m'], ['error', '\x1b[31m']]) {
  const original = console[name].bind(console)
  console[name] = (...args) => {
    const text = util.format(...args)
    if (!text.trim() || NOISE.test(text)) return
    const auto = color || (/^\[settings\]|^==>/.test(text) ? '\x1b[36m' : '')
    original(auto && !text.includes('\x1b[') ? auto + text + RESET : text)
  }
}
