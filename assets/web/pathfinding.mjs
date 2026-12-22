// Flat row-major cells. Zero blocks entry. Moves pay the destination's cost.
const before = (a, b) => a.f < b.f || (a.f === b.f && a.id < b.id)

class Frontier {
  items = []
  push(item) {
    const a = this.items
    let i = a.length
    while (i > 0) {
      const p = Math.floor((i - 1) / 2)
      if (!before(item, a[p])) break
      a[i] = a[p]
      i = p
    }
    a[i] = item
  }
  pop() {
    const a = this.items
    const first = a[0], tail = a.pop()
    if (!a.length) return first
    let i = 0
    while (2 * i + 1 < a.length) {
      let child = 2 * i + 1
      if (child + 1 < a.length && before(a[child + 1], a[child])) child++
      if (!before(a[child], tail)) break
      a[i] = a[child]
      i = child
    }
    a[i] = tail
    return first
  }
}

export function findPath(cells, width, start, goal, algorithm = 'astar') {
  if (!Array.isArray(cells) || !Number.isInteger(width) || width < 1 ||
      !cells.length || cells.length % width || cells.length > 1_000_000 ||
      ![start, goal].every(i => Number.isInteger(i) && i >= 0 && i < cells.length) ||
      !['astar', 'dijkstra'].includes(algorithm)) throw new RangeError('Invalid grid, mode or endpoints')
  let min = Infinity
  for (const w of cells) {
    if (!Number.isInteger(w) || w < 0 || w > 1_000_000) throw new RangeError('Invalid cost')
    if (w > 0) min = Math.min(min, w)
  }
  if (!cells[start] || !cells[goal]) return null
  const h = i => algorithm === 'dijkstra' ? 0 : min * (
    Math.abs(i % width - goal % width) + Math.abs(Math.floor(i / width) - Math.floor(goal / width)))
  const dist = new Float64Array(cells.length).fill(Infinity)
  const parent = new Int32Array(cells.length).fill(-1)
  const open = new Frontier()
  dist[start] = 0
  open.push({id:start, g:0, f:h(start)})
  let expanded = 0
  while (open.items.length) {
    const {id, g} = open.pop()
    if (g !== dist[id]) continue
    expanded++
    if (id === goal) {
      const path = []
      for (let i = goal; i !== -1; i = parent[i]) path.push(i)
      return {cost:g, path:path.reverse(), expanded}
    }
    const x = id % width
    for (const n of [id - width, x ? id - 1 : -1, x + 1 < width ? id + 1 : -1, id + width]) {
      if (n < 0 || n >= cells.length || !cells[n]) continue
      const candidate = g + cells[n]
      if (candidate >= dist[n]) continue
      dist[n] = candidate
      parent[n] = id
      open.push({id:n, g:candidate, f:candidate + h(n)})
    }
  }
  return null
}
