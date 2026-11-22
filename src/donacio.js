const DIA_MS = 86_400_000
const INTERVAL_MESOS = 2

function dataUTC(valor) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return null
  const data = new Date(valor + 'T00:00:00Z')
  return Number.isFinite(data.getTime()) && data.toISOString().slice(0, 10) === valor ? data : null
}

export function avuiLocal(ara = new Date()) {
  const mes = String(ara.getMonth() + 1).padStart(2, '0')
  const dia = String(ara.getDate()).padStart(2, '0')
  return `${ara.getFullYear()}-${mes}-${dia}`
}

export function terminiDonacio(ultima, avui = avuiLocal()) {
  const data = dataUTC(ultima)
  const referencia = dataUTC(avui)
  if (!data || !referencia || ultima > avui) return null

  const dia = data.getUTCDate()
  data.setUTCMonth(data.getUTCMonth() + INTERVAL_MESOS + 1, 0)
  data.setUTCDate(Math.min(dia, data.getUTCDate()))
  return {
    data: data.toISOString().slice(0, 10),
    dies: Math.max(0, (data - referencia) / DIA_MS),
  }
}
