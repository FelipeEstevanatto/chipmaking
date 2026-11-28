/** Geometry of a sliced ingot: wafers per ingot, kerf width and silicon utilisation.
 *
 * The starting scenario illustrates solar-wafer slicing with a slurry saw. Thickness and
 * length are illustrative choices; the loss fraction comes from the cited solar process.
 */

export const LENGTH_MIN = 200
export const LENGTH_MAX = 2000
export const LENGTH_STEP = 50
export const THICKNESS_MIN = 100
export const THICKNESS_MAX = 900
export const THICKNESS_STEP = 5
export const LOSS_MIN = 5
export const LOSS_MAX = 60
export const LOSS_STEP = 1

export const LENGTH_DEFAULT = 1000
export const THICKNESS_DEFAULT = 180
export const LOSS_DEFAULT = 30

/** The pitch is the wafer plus the kerf it loses; the loss fraction is kerf / pitch. */
export function pitchUm(thicknessUm: number, lossPercent: number): number {
  return thicknessUm / (1 - lossPercent / 100)
}

export function wafersPerIngot(lengthMm: number, thicknessUm: number, lossPercent: number): number {
  return Math.floor((lengthMm * 10 * (100 - lossPercent)) / thicknessUm)
}

export function kerfUm(thicknessUm: number, lossPercent: number): number {
  return pitchUm(thicknessUm, lossPercent) - thicknessUm
}

export function utilisation(thicknessUm: number, lossPercent: number): number {
  return thicknessUm / pitchUm(thicknessUm, lossPercent)
}
