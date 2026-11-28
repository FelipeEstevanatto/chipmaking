/** The wafer-edge lookup from SEMI M1, and the geometry the decoder draws.
 *
 * On smaller wafers the primary flat gives a reference for the optional secondary flat. The
 * chapter table and decoder share the angles. At 200 and 300 mm the decoder shows notched wafers.
 */

export type WaferDiameter = 150 | 200 | 300
export type Doping = 'P' | 'N'
export type Orientation = '<100>' | '<111>'

export interface EdgeInfo {
  kind: 'flat' | 'notch'
  diameter: WaferDiameter
  doping: Doping | null
  orientation: Orientation | '<110>' | null
  /** Angle of the secondary flat from the primary, in degrees. Null when there is none. */
  secondary: number | null
  labelPt: string
  labelEn: string
  notePt: string
  noteEn: string
}

export const FLAT_TABLE: Array<{
  doping: Doping
  orientation: Orientation
  secondary: number | null
  secondary150?: number
}> = [
  { doping: 'P', orientation: '<111>', secondary: null },
  { doping: 'N', orientation: '<111>', secondary: 45 },
  { doping: 'P', orientation: '<100>', secondary: 90 },
  { doping: 'N', orientation: '<100>', secondary: 180, secondary150: 135 },
]

export function edgeInfo(diameter: WaferDiameter, doping: Doping, orientation: Orientation): EdgeInfo {
  if (diameter !== 150) {
    return {
      kind: 'notch',
      diameter,
      doping: null,
      orientation: '<110>',
      secondary: null,
      labelPt: `${diameter} mm: entalhe, eixo <110>`,
      labelEn: `${diameter} mm: notch, <110> axis`,
      notePt:
        diameter === 200
          ? 'O desenho mostra a variante com entalhe. A SEMI M1 também prevê wafers de 200 mm com flat primário, sem o secundário.'
          : 'O entalhe marca o eixo cristalográfico. Para saber o tipo de dopagem, consulte a documentação do lote.',
      noteEn:
        diameter === 200
          ? 'The drawing shows the notched version. SEMI M1 also specifies 200 mm wafers with a primary flat and no secondary flat.'
          : 'The notch marks the crystal axis. Check the lot documentation for the doping type.',
    }
  }

  const row = FLAT_TABLE.find((entry) => entry.doping === doping && entry.orientation === orientation)!
  const secondary = row.secondary150 ?? row.secondary
  return {
    kind: 'flat',
    diameter,
    doping,
    orientation,
    secondary,
    labelPt: `150 mm, ${doping}, ${orientation}: ${
      secondary === null ? 'sem flat secundário' : `secundário a ${secondary}°`
    }`,
    labelEn: `150 mm, ${doping}, ${orientation}: ${
      secondary === null ? 'no secondary flat' : `secondary at ${secondary}°`
    }`,
    notePt: row.secondary150 !== undefined
      ? `Desde 1.º de janeiro de 1990, o ângulo para 150 mm é ${secondary}°. Antes dessa data era ${row.secondary}°.`
      : 'O primário é a referência de orientação; o secundário, quando existe, codifica tipo e orientação de uma vez.',
    noteEn: row.secondary150 !== undefined
      ? `For 150 mm wafers, the angle changed from ${row.secondary}° to ${secondary}° on 1 January 1990.`
      : 'The primary is the orientation reference; the secondary, when present, encodes type and orientation at once.',
  }
}

/** A point on a circle, in screen coordinates where 0° is +x and angles grow clockwise. */
export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

/**
 * Closed path for a wafer with flats. This is the same construction as
 * `scripts/gen-wafer-identification-svg.py`: each flat is a chord between two arcs, and the sweep
 * flag takes the long way around so the outline stays on the wafer.
 */
export function flatOutline(cx: number, cy: number, r: number, flats: Array<[number, number]>): string {
  if (!flats.length) {
    const [x0, y0] = polar(cx, cy, r, 0)
    const [x1, y1] = polar(cx, cy, r, 180)
    return `M ${x0.toFixed(2)},${y0.toFixed(2)} A ${r},${r} 0 1 1 ${x1.toFixed(2)},${y1.toFixed(2)} A ${r},${r} 0 1 1 ${x0.toFixed(2)},${y0.toFixed(2)} Z`
  }

  const sorted = [...flats].sort((a, b) => a[0] - b[0])
  const at = (deg: number) => {
    const [x, y] = polar(cx, cy, r, deg)
    return `${x.toFixed(2)},${y.toFixed(2)}`
  }

  const first = sorted[0]
  let path = `M ${at(first[0] + first[1])}`
  for (let i = 0; i < sorted.length; i++) {
    const currentEnd = sorted[i][0] + sorted[i][1]
    if (i + 1 < sorted.length) {
      const nextStart = sorted[i + 1][0] - sorted[i + 1][1]
      const nextEnd = sorted[i + 1][0] + sorted[i + 1][1]
      const large = nextStart - currentEnd > 180 ? 1 : 0
      path += ` A ${r},${r} 0 ${large} 1 ${at(nextStart)} L ${at(nextEnd)}`
    } else {
      const wrap = first[0] - first[1] + 360
      const large = wrap - currentEnd > 180 ? 1 : 0
      path += ` A ${r},${r} 0 ${large} 1 ${at(wrap)}`
    }
  }
  return `${path} Z`
}

/** The chord of a flat, for the accent line drawn on top of the outline. */
export function flatLine(cx: number, cy: number, r: number, angle: number, half: number): string {
  const [x0, y0] = polar(cx, cy, r, angle - half)
  const [x1, y1] = polar(cx, cy, r, angle + half)
  return `M ${x0.toFixed(2)},${y0.toFixed(2)} L ${x1.toFixed(2)},${y1.toFixed(2)}`
}
