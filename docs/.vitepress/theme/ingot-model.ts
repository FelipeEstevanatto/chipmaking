/**
 * Dopant segregation along a Czochralski ingot, for `IngotDopingExplorer.vue`.
 *
 * Normal freezing (Pfann 1952): when a fraction g of the melt has solidified, the dopant
 * concentration in the crystal is C(g) = k·C0·(1 − g)^(k − 1). With resistivity taken as inversely
 * proportional to concentration (mobility held fixed, which the explorer says), the resistivity
 * relative to the head is ρ(g)/ρ(0) = (1 − g)^(1 − k).
 *
 * The model uses the chapter's coefficients, a well-mixed melt and no diffusion in the solid.
 */

export interface Dopant {
  id: string
  label: { pt: string; en: string }
  k: number
}

export const DOPANTS: Dopant[] = [
  { id: 'boron', label: { pt: 'Boro (tipo p)', en: 'Boron (p-type)' }, k: 0.8 },
  { id: 'phosphorus', label: { pt: 'Fósforo (tipo n)', en: 'Phosphorus (n-type)' }, k: 0.35 },
  { id: 'gallium', label: { pt: 'Gálio (tipo p)', en: 'Gallium (p-type)' }, k: 0.008 },
]

export const SOURCE_IDS = ['pfann-1952', 'lid-hallam']

/** Resistivity at fraction solidified g, relative to the head of the ingot. */
export function relativeResistivity(k: number, g: number): number {
  return Math.pow(1 - g, 1 - k)
}

/** Concentration at fraction solidified g, relative to the starting melt concentration C0. */
export function relativeConcentration(k: number, g: number): number {
  return k * Math.pow(1 - g, k - 1)
}

/**
 * Cut positions measured from the head as fractions of the grown ingot.
 * Fillets and end cones are ignored, so length is proportional to solidified mass.
 * The input resistivities use the same reference, and 0 < k < 1 for these dopants.
 */
export function resistivityWindow(
  k: number,
  head: number,
  lower: number,
  upper: number,
  solidified: number,
): { start: number; end: number; fraction: number } {
  const crossing = (limit: number) => {
    const g = 1 - Math.pow(limit / head, 1 / (1 - k))
    return Math.min(1, Math.max(0, g / solidified))
  }

  const start = crossing(upper)
  const end = crossing(lower)
  return { start, end, fraction: end - start }
}
