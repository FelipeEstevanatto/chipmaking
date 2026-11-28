export function sliceIngot(lengthMm: number, trimMm: number, thicknessUm: number, kerfUm: number) {
  const length = lengthMm * 1000
  const trim = trimMm * 1000
  const available = length - trim
  const pitch = thicknessUm + kerfUm
  const wafers = Math.floor(available / pitch)
  const budget = {
    wafer: wafers * thicknessUm,
    kerf: wafers * kerfUm,
    trim,
    remainder: available % pitch,
  }

  return { wafers, pitch, length, budget }
}
