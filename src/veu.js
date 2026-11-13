export const DURADA_VEU = 8000
const TIPUS_AUDIO = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus']

// L'àudio queda a la memòria del dispositiu: no s'envia ni es desa a la partida.
export class Repetidor {
  constructor(notifica) {
    this.notifica = notifica
    this.torn = 0
  }

  mostra(fase, error = '') { this.notifica?.({ fase, error }) }

  alliberaMicrofon() {
    this.flux?.getTracks().forEach(pista => pista.stop())
    this.flux = null
  }

  atura() {
    this.torn++
    clearTimeout(this.temporitzador)
    if (this.gravador) {
      this.gravador.onstop = this.gravador.ondataavailable = this.gravador.onerror = null
      if (this.gravador.state !== 'inactive') {
        try { this.gravador.stop() } catch { /* Ja s'ha aturat. */ }
      }
      this.gravador = null
    }
    this.alliberaMicrofon()
    if (this.font) {
      this.font.onended = null
      try { this.font.stop() } catch { /* Ja s'ha acabat. */ }
      this.font.disconnect()
      this.font = null
    }
    if (this.audio) {
      this.audio.onended = this.audio.onerror = null
      this.audio.pause()
      this.audio.removeAttribute('src')
      this.audio = null
    }
    if (this.url) URL.revokeObjectURL(this.url)
    this.url = null
    this.mostra('inactiu')
  }

  desconnecta() {
    this.notifica = null
    this.atura()
    this.context?.close().catch(() => {})
    this.context = null
  }

  falla(missatge) {
    this.atura()
    this.mostra('inactiu', missatge)
  }

  async inicia() {
    this.atura()
    if (!globalThis.isSecureContext || !navigator.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) {
      this.mostra('inactiu', 'El micròfon necessita HTTPS o localhost i un navegador compatible.')
      return
    }
    const torn = ++this.torn
    this.mostra('esperant')
    try {
      const Context = globalThis.AudioContext ?? globalThis.webkitAudioContext
      if (Context) {
        try {
          this.context ??= new Context()
          this.context.resume().catch(() => {})
        } catch { /* Es pot reproduir amb l'element d'àudio. */ }
      }
      const flux = await navigator.mediaDevices.getUserMedia({ audio: true, video: false })
      if (torn !== this.torn) {
        flux.getTracks().forEach(pista => pista.stop())
        return
      }
      this.flux = flux
      const mimeType = TIPUS_AUDIO.find(tipus => MediaRecorder.isTypeSupported?.(tipus))
      const gravador = new MediaRecorder(flux, mimeType ? { mimeType } : undefined)
      this.gravador = gravador
      const parts = []
      let mida = 0
      gravador.ondataavailable = event => {
        if (torn !== this.torn || !event.data.size) return
        mida += event.data.size
        if (mida > 2_000_000) { this.falla('Prova amb una frase més curta.'); return }
        parts.push(event.data)
      }
      gravador.onerror = () => {
        if (torn === this.torn) this.falla('No he pogut gravar. Torna-ho a provar.')
      }
      gravador.onstop = () => {
        if (torn !== this.torn) return
        clearTimeout(this.temporitzador)
        this.gravador = null
        this.alliberaMicrofon()
        const clip = new Blob(parts, { type: gravador.mimeType || mimeType })
        if (!clip.size) { this.falla('No he sentit res. Torna-ho a provar.'); return }
        this.repeteix(clip, torn)
      }
      gravador.start(200)
      this.mostra('gravant')
      this.temporitzador = setTimeout(() => this.acaba(), DURADA_VEU)
    } catch (error) {
      if (torn !== this.torn) return
      this.falla(error.name === 'NotAllowedError' || error.name === 'SecurityError'
        ? 'Permet el micròfon al navegador per parlar amb en Sangui.'
        : error.name === 'NotFoundError' ? 'No he trobat cap micròfon.' : 'No puc obrir el micròfon. Torna-ho a provar.')
    }
  }

  acaba() {
    if (this.gravador?.state !== 'recording') return
    clearTimeout(this.temporitzador)
    this.mostra('processant')
    this.gravador.stop()
    this.alliberaMicrofon()
  }

  async repeteix(clip, torn) {
    this.mostra('processant')
    if (this.context) {
      try {
        const buffer = await this.context.decodeAudioData(await clip.arrayBuffer())
        if (torn !== this.torn) return
        await this.context.resume()
        if (torn !== this.torn) return
        const font = this.context.createBufferSource()
        font.buffer = buffer
        font.playbackRate.value = 1.25
        font.connect(this.context.destination)
        this.font = font
        font.onended = () => {
          font.disconnect()
          if (torn !== this.torn) return
          this.font = null
          this.mostra('inactiu')
        }
        font.start()
        this.mostra('reproduint')
        return
      } catch { /* Alguns navegadors descodifiquen millor amb l'element d'àudio. */ }
    }
    if (torn !== this.torn) return
    try {
      this.url = URL.createObjectURL(clip)
      const audio = new Audio(this.url)
      this.audio = audio
      audio.playbackRate = 1.25
      audio.preservesPitch = false
      audio.onended = () => { if (torn === this.torn) this.atura() }
      audio.onerror = () => { if (torn === this.torn) this.falla('No he pogut repetir la frase. Torna-ho a provar.') }
      await audio.play()
      if (torn === this.torn) this.mostra('reproduint')
    } catch {
      if (torn === this.torn) this.falla('Toca el micròfon i torna-ho a provar.')
    }
  }
}
