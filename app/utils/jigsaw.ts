/**
 * SVG paths for real jigsaw pieces (knobs and holes) laid over the cartoon.
 * Neighbouring pieces share the same edge curve: one gets a knob, the other the matching hole,
 * so together they cover the frame without gaps.
 */

/** [light, base] gradient stops per puzzle piece; the progress trail reuses them */
export const PIECE_COLORS = [
  ['#ffc2d6', '#ff8fb1'],
  ['#ffe08f', '#ffc94d'],
  ['#9fd8f4', '#5dbbea'],
  ['#9ee6bf', '#5fd197'],
  ['#d4bfff', '#b38cff'],
  ['#ffc8a6', '#ffa26b'],
] as const

/** 1 = knob outwards, -1 = hole inwards, 0 = straight outer border */
type Tab = -1 | 0 | 1

export interface JigsawPiece {
  index: number
  col: number
  row: number
  /** SVG path data */
  d: string
  /** Centre of the cell, for the "?" label */
  cx: number
  cy: number
}

const round = (n: number) => Math.round(n * 100) / 100

/** One edge from A to B, with a knob/hole of the given size in the middle. */
function edge(ax: number, ay: number, bx: number, by: number, tab: Tab, size: number): string {
  if (tab === 0) return `L${round(bx)},${round(by)}`

  const len = Math.hypot(bx - ax, by - ay)
  const ux = (bx - ax) / len
  const uy = (by - ay) / len
  // Outward normal of a clockwise path in screen coordinates (y points down)
  const nx = uy * tab
  const ny = -ux * tab
  const mx = (ax + bx) / 2
  const my = (ay + by) / 2
  // a: offset along the edge, n: offset along the normal (both in knob-size units)
  const p = (a: number, n: number) =>
    `${round(mx + (ux * a + nx * n) * size)},${round(my + (uy * a + ny * n) * size)}`

  return [
    `L${p(-0.5, 0)}`,
    `C${p(-0.5, 0.35)} ${p(-0.95, 0.5)} ${p(-0.95, 0.95)}`,
    `C${p(-0.95, 1.5)} ${p(0.95, 1.5)} ${p(0.95, 0.95)}`,
    `C${p(0.95, 0.5)} ${p(0.5, 0.35)} ${p(0.5, 0)}`,
    `L${round(bx)},${round(by)}`,
  ].join(' ')
}

export function jigsawPieces(cols: number, rows: number, width: number, height: number): JigsawPiece[] {
  const w = width / cols
  const h = height / rows
  const size = Math.min(w, h) * 0.26

  // Direction of each inner edge, alternating so the pieces look varied:
  // vertical edge right of (col,row): 1 = knob points right; horizontal edge below (col,row): 1 = knob points down
  const vertical = (col: number, row: number): Tab => ((col + row) % 2 ? 1 : -1)
  const horizontal = (col: number, row: number): Tab => ((col + row) % 2 ? -1 : 1)

  const pieces: JigsawPiece[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x0 = col * w
      const y0 = row * h
      const x1 = x0 + w
      const y1 = y0 + h

      const top: Tab = row === 0 ? 0 : (-horizontal(col, row - 1) as Tab)
      const right: Tab = col === cols - 1 ? 0 : vertical(col, row)
      const bottom: Tab = row === rows - 1 ? 0 : horizontal(col, row)
      const left: Tab = col === 0 ? 0 : (-vertical(col - 1, row) as Tab)

      pieces.push({
        index: row * cols + col,
        col,
        row,
        d: [
          `M${round(x0)},${round(y0)}`,
          edge(x0, y0, x1, y0, top, size),
          edge(x1, y0, x1, y1, right, size),
          edge(x1, y1, x0, y1, bottom, size),
          edge(x0, y1, x0, y0, left, size),
          'Z',
        ].join(' '),
        cx: round(x0 + w / 2),
        cy: round(y0 + h / 2),
      })
    }
  }
  return pieces
}
