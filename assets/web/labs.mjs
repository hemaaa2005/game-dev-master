// Small, engine-free examples. Each function has its own assumptions in references/.
function requireCondition(value, message) {
  if (!value) throw new RangeError(message)
}

// Store integer microseconds * Hz to avoid rounding 1/60 to a whole microsecond.
export class Clock {
  constructor(hz = 60, maxSteps = 6) {
    requireCondition(Number.isSafeInteger(hz) && hz > 0 && hz <= 1000 &&
      Number.isSafeInteger(maxSteps) && maxSteps > 0, 'Invalid clock')
    this.hz = hz
    this.maxSteps = maxSteps
    this.units = 0
  }
  advance(micros) {
    requireCondition(Number.isSafeInteger(micros) && micros >= 0 &&
      Number.isSafeInteger(micros * this.hz + this.units), 'Invalid interval')
    this.units += micros * this.hz
    const due = Math.floor(this.units / 1_000_000)
    this.units %= 1_000_000
    const steps = Math.min(due, this.maxSteps)
    return {steps, dropped:due-steps, alpha:this.units / 1_000_000}
  }
  reset() { this.units = 0 }
}

// One action, sampled once per tick. Supply the actual held state on transitions.
export class ActionGate {
  constructor() { this.enter(false) }
  enter(held) { this.wasDown = Boolean(held); this.expires = -1 }
  sample(tick, held, ready, windowTicks = 0) {
    requireCondition([tick,windowTicks].every(n=>Number.isSafeInteger(n) && n>=0), 'Invalid tick')
    if (held && !this.wasDown) this.expires = tick + windowTicks
    this.wasDown = Boolean(held)
    if (!ready || tick > this.expires) return false
    this.expires = -1
    return true
  }
}

// Earliest time a moving point intersects a stationary disc during one interval.
// Coordinates and velocity use a common frame. Inflate the radius for a disc mover.
export function impact(x, y, vx, vy, radius, seconds) {
  requireCondition([x,y,vx,vy,radius,seconds].every(Number.isFinite) && radius >= 0 && seconds >= 0, 'Invalid sweep')
  const c = x*x + y*y - radius*radius
  if (c <= 0) return 0
  const a = vx*vx + vy*vy, b = x*vx + y*vy
  if (!a || b >= 0) return null
  const discriminant = b*b - a*c
  if (discriminant < 0) return null
  const t = c / (-b + Math.sqrt(discriminant))
  return t <= seconds ? t : null
}

// Stable utility choice. Drop ineligible candidates before applying the hold margin.
export function choose(actions, previous, margin=0.1) {
  requireCondition(Number.isFinite(margin) && margin >= 0, 'Invalid margin')
  const allowed = actions.filter(a=>a.allowed)
  if (!allowed.length) return null
  requireCondition(allowed.every(a=>Number.isFinite(a.score) && a.score>=0 && a.score<=1), 'Invalid score')
  const best = allowed.reduce((a,b)=>a.score>=b.score?a:b)
  const current = allowed.find(a=>a.id===previous)
  return current && best.score<=current.score+margin ? current.id : best.id
}

// Reachability on a generated map with one reusable key. # wall, K key, D door.
export function reachable(rows) {
  const width = rows[0]?.length, map = rows.join('')
  requireCondition(width && rows.every(row=>row.length===width && /^[.SKDE#]+$/.test(row)) &&
    map.split('S').length===2 && map.split('E').length===2, 'Malformed level')
  const first = map.indexOf('S')*2
  const queue = [first], seen = new Set(queue)
  for (const state of queue) {
    const id = Math.floor(state/2), key = state%2, x = id%width
    if (map[id]==='E') return true
    for(const to of [id-width, x>0?id-1:-1, x+1<width?id+1:-1, id+width]) {
      if (to<0 || to>=map.length || map[to]==='#' || (map[to]==='D'&&!key)) continue
      const next = to*2 + (map[to]==='K'?1:key)
      if (!seen.has(next)) { seen.add(next); queue.push(next) }
    }
  }
  return false
}

// Fire immediately. A reload adds downtime on top of the normal shot spacing.
export function killTime(hp, damage, rate, capacity, reload) {
  requireCondition([hp,damage,capacity].every(n=>Number.isSafeInteger(n) && n>0) &&
    Number.isFinite(rate) && rate>0 && Number.isFinite(reload) && reload>=0,'Invalid combat parameters')
  const intervals = Math.ceil(hp/damage)-1
  return intervals/rate + Math.floor(intervals/capacity)*reload
}

// One ordered session, no sequence wrap. World snapshots include the last input processed.
export function reconcile(local, snapshot) {
  if (snapshot.session!==local.session || snapshot.tick<=local.tick) return local
  requireCondition([snapshot.tick,snapshot.ack].every(n=>Number.isSafeInteger(n) && n>=0) &&
    snapshot.ack>=local.ack && snapshot.ack<=local.sent && Number.isFinite(snapshot.x), 'Invalid snapshot')
  const pending = local.pending.filter(i=>i.seq>snapshot.ack)
  const x = pending.reduce((x,i)=>x+i.dx,snapshot.x)
  return {...local, tick:snapshot.tick, ack:snapshot.ack, x, pending}
}
