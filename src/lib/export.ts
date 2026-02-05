export function exportarCSV(filas: Record<string, unknown>[]): string {
  if (filas.length === 0) return ''

  const cabeceras = Object.keys(filas[0])
  const lineas = filas.map((fila) =>
    cabeceras.map((c) => String(fila[c])).join(','),
  )

  return [cabeceras.join(','), ...lineas].join('\n')
}
