/** The three plane families the structure chapter compares, and the cube projection the explorer draws.
 *
 * The plane is `h x + k y + l z = (h + k + l) / 2`, which passes through the centre of the unit cell.
 * The spacing is the cubic `d = a / sqrt(h² + k² + l²)`, with `a` read from the same Si structure the
 * crystal viewer uses, so the value cannot drift from the lattice constant.
 */
import { getStructure } from './crystal/structures'

export type PlaneId = '100' | '110' | '111'

export interface Plane {
  id: PlaneId
  h: number
  k: number
  l: number
  /** Angle between the plane normal and <100>, in degrees. */
  angle: number
  /** Spacing between equivalent planes, in Å. */
  spacing: number
  labelPt: string
  labelEn: string
}

const A = getStructure('si').cell.a

export const PLANES: Plane[] = [
  {
    id: '100',
    h: 1,
    k: 0,
    l: 0,
    angle: 0,
    spacing: A,
    labelPt: '(100): face',
    labelEn: '(100): face',
  },
  {
    id: '110',
    h: 1,
    k: 1,
    l: 0,
    angle: 45,
    spacing: A / Math.SQRT2,
    labelPt: '(110): diagonal',
    labelEn: '(110): diagonal',
  },
  {
    id: '111',
    h: 1,
    k: 1,
    l: 1,
    angle: 54.7356,
    spacing: A / Math.sqrt(3),
    labelPt: '(111): triangular',
    labelEn: '(111): triangular',
  },
]

export type Point3 = [number, number, number]

export const CUBE_VERTICES: Point3[] = []
for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) CUBE_VERTICES.push([x, y, z])

export const CUBE_EDGES: Array<[Point3, Point3]> = []
for (let i = 0; i < CUBE_VERTICES.length; i++) {
  for (let j = i + 1; j < CUBE_VERTICES.length; j++) {
    const a = CUBE_VERTICES[i]
    const b = CUBE_VERTICES[j]
    let diff = 0
    for (let k = 0; k < 3; k++) if (a[k] !== b[k]) diff++
    if (diff === 1) CUBE_EDGES.push([a, b])
  }
}

/** Isometric projection, with y up the page. */
export function project([x, y, z]: Point3, scale = 110, cx = 150, cy = 145): [number, number] {
  const cos30 = Math.cos(Math.PI / 6)
  const px = (x - y) * cos30
  const py = (x + y) * 0.5 - z
  return [cx + px * scale, cy + py * scale]
}

/** Intersections of the plane with the cube edges, sorted around their centroid. */
export function planePolygon(plane: Plane): Array<[number, number]> {
  const d = (plane.h + plane.k + plane.l) / 2
  const points: Point3[] = []
  const add = (p: Point3) => {
    if (!points.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-6)) points.push(p)
  }
  for (const [a, b] of CUBE_EDGES) {
    const fa = plane.h * a[0] + plane.k * a[1] + plane.l * a[2] - d
    const fb = plane.h * b[0] + plane.k * b[1] + plane.l * b[2] - d
    if (Math.abs(fa) < 1e-9) add(a)
    if (Math.abs(fb) < 1e-9) add(b)
    if (fa * fb < 0) {
      const t = fa / (fa - fb)
      add([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])])
    }
  }
  const projected = points.map((p) => project(p))
  const cx = projected.reduce((sum, p) => sum + p[0], 0) / Math.max(projected.length, 1)
  const cy = projected.reduce((sum, p) => sum + p[1], 0) / Math.max(projected.length, 1)
  return projected.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx))
}

export function polygonPath(points: Array<[number, number]>): string {
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)},${y.toFixed(2)}`).join(' ') + ' Z'
}
