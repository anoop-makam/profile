import type { Skill, SkillCategory } from '@/types'

export type NodeLayout = {
  id: string
  x: number
  y: number
  r: number
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5))

export function constellationHeight(width: number, count: number): number {
  return Math.max(580, Math.ceil((count * 22000) / Math.max(width, 320)))
}

export function layoutConstellation(
  items: Pick<Skill, 'id' | 'category' | 'weight'>[],
  width: number,
  height: number,
  filter: 'all' | SkillCategory,
): NodeLayout[] {
  const cx = width * 0.5
  const cy = height * 0.5
  const groups = new Map<SkillCategory, Pick<Skill, 'id' | 'category' | 'weight'>[]>()
  for (const item of items) {
    const list = groups.get(item.category) ?? []
    list.push(item)
    groups.set(item.category, list)
  }
  const cats = [...groups.keys()]
  const layouts: NodeLayout[] = []

  cats.forEach((category, catIndex) => {
    const members = groups.get(category) ?? []
    const angle = (catIndex / cats.length) * Math.PI * 2 - Math.PI / 2
    const clusterX = cats.length === 1 ? cx : cx + Math.cos(angle) * width * 0.32
    const clusterY = cats.length === 1 ? cy : cy + Math.sin(angle) * height * 0.32
    const matching = filter === 'all' || filter === category
    const spread = Math.min(width * 0.22, 70 + members.length * 10)

    members.forEach((item, index) => {
      const t = (index + 0.5) / Math.max(members.length, 1)
      const localR = Math.sqrt(t) * spread
      const localA = index * GOLDEN
      let x = clusterX + Math.cos(localA) * localR
      let y = clusterY + Math.sin(localA) * localR * 0.86
      if (matching && filter !== 'all') {
        x = x * 0.72 + cx * 0.28
        y = y * 0.72 + cy * 0.28
      } else if (filter !== 'all') {
        x = x * 1.06 - cx * 0.06
        y = y * 1.06 - cy * 0.06
      }
      const base = matching ? 35 + item.weight * 7 : 11
      layouts.push({
        id: item.id,
        x: clamp(x, base + 24, width - base - 24),
        y: clamp(y, base + 24, height - base - 24),
        r: base,
      })
    })
  })

  // Keep clear space between circles, including circles in neighboring clusters.
  for (let pass = 0; pass < 300; pass += 1) {
    let overlap = 0
    for (let i = 0; i < layouts.length; i += 1) {
      const a = layouts[i]!
      for (let j = i + 1; j < layouts.length; j += 1) {
        const b = layouts[j]!
        const dx = b.x - a.x
        const dy = b.y - a.y
        const distance = Math.hypot(dx, dy)
        const minimum = a.r + b.r + 36
        if (distance >= minimum) continue
        const push = (minimum - distance) / 2
        const ux = distance > 0 ? dx / distance : Math.cos(j * GOLDEN)
        const uy = distance > 0 ? dy / distance : Math.sin(j * GOLDEN)
        a.x -= ux * push
        a.y -= uy * push
        b.x += ux * push
        b.y += uy * push
        overlap = Math.max(overlap, minimum - distance)
      }
    }
    for (const node of layouts) {
      node.x = clamp(node.x, node.r + 24, width - node.r - 24)
      node.y = clamp(node.y, node.r + 24, height - node.r - 24)
    }
    if (overlap < 0.1) break
  }

  return layouts
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function wrapLabel(name: string): string[] {
  if (/[\s-]/u.test(name)) return name.split(/[\s-]+/u)
  const camel = name
    .replaceAll(/([a-z])([A-Z])/gu, '$1 $2')
    .replaceAll(/([A-Za-z])(\d)/gu, '$1 $2')
  if (camel !== name) return camel.split(' ')
  return [name]
}
