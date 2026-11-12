export function urlDelJoc(adreca) {
  try {
    const url = new URL(adreca)
    const host = url.hostname.toLowerCase().replace(/\.$/, '')
    const ipv4 = /^\d+\.\d+\.\d+\.\d+$/.test(host)
    const xarxaPrivada = ipv4 && /^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)
    const privat = !host.includes('.') || /\.(localhost|local|test)$/.test(host) ||
      xarxaPrivada
    if (privat || !['http:', 'https:'].includes(url.protocol) || url.username || url.password) return ''
    url.search = ''
    url.hash = 'apren'
    return url.href
  } catch {
    return ''
  }
}

export function preparaComparticio(missatge, adreca = globalThis.location?.href) {
  const url = urlDelJoc(adreca)
  const text = missatge + ' Anima’t a jugar a Sangui i aprendre sobre la donació de sang! #Sangui'
  const textComplet = text + (url ? '\n' + url : '')
  const x = new URL('https://x.com/intent/tweet')
  x.searchParams.set('text', text)
  if (url) x.searchParams.set('url', url)
  return {
    natiu: { title: 'Sangui · La cadena solidària', text, ...(url ? { url } : {}) },
    textComplet,
    whatsapp: 'https://wa.me/?text=' + encodeURIComponent(textComplet),
    x: x.href,
  }
}
