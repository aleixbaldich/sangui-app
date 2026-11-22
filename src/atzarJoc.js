export function triaAmbLlavor(llavor, index, limit) {
  const a = Math.imul(llavor ^ Math.imul(index + 1, 0x9e3779b9), 0x85ebca6b)
  const b = Math.imul(a ^ (a >>> 13), 0xc2b2ae35)
  return Math.floor(((b ^ (b >>> 16)) >>> 0) / 2 ** 32 * limit)
}

export function barrejaAmbLlavor(elements, llavor, inici) {
  const barreja = [...elements]
  for (let i = barreja.length - 1; i > 0; i--) {
    const j = triaAmbLlavor(llavor, inici + i, i + 1)
    ;[barreja[i], barreja[j]] = [barreja[j], barreja[i]]
  }
  return barreja
}
