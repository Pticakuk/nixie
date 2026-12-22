import type { Shape } from '../stage'
import { both, line } from '../stage'

/** The trunk of a palm with its rings; the foot at 0,0, the top at `lean`, −h */
export const BARK_LINES = (h: number, lean: number, w: number): Shape[] => {
  const n = Math.max(2, Math.round(h / 17))
  return [
    both(`M${-w * 1.5} 4Q${-w} ${-h * 0.5} ${lean - w * 0.7} ${-h}H${lean + w * 0.7}Q${w} ${-h * 0.5} ${w * 1.5} 4Z`, '#c79a63', '#94683d', 2.2),
    line(Array.from({ length: n }, (_, i) => `M${(lean * ((i + 0.6) / n) ** 2 - w * 0.8).toFixed(1)} ${(-h * ((i + 0.6) / n) - 2).toFixed(1)}q${w * 0.8} 5 ${w * 1.6} 0`).join(''), '#94683d', 2, 0.75),
  ]
}
