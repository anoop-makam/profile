import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { skills, type SkillCategory } from '@/data/skills'
import { constellationHeight, layoutConstellation, wrapLabel } from '@/lib/constellation'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { describeSkill } from '@/lib/skillDescriptions'
import { cn } from '@/lib/utils'
import type { Skill } from '@/types'

export function SkillConstellation({
  filter,
  selectedId,
  onSelect,
}: {
  filter: 'all' | SkillCategory
  selectedId: string | null
  onSelect: (id: string | null) => void
}) {
  const fieldRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(1000)
  const [hovered, setHovered] = useState<string | null>(null)
  const reduce = useReducedMotion()
  const visibleSkills = useMemo(() => filter === 'all' ? skills : skills.filter((skill) => skill.category === filter), [filter])
  const fieldHeight = constellationHeight(width, visibleSkills.length)

  useEffect(() => {
    const node = fieldRef.current
    if (!node) return
    const observer = new ResizeObserver((entries) => {
      const box = entries[0]?.contentRect
      if (!box) return
      setWidth(box.width)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setHovered(null)
  }, [filter])

  const layouts = useMemo(
    () => layoutConstellation(visibleSkills, width, fieldHeight, filter),
    [visibleSkills, width, fieldHeight, filter],
  )

  const byId = useMemo(() => new Map(layouts.map((node) => [node.id, node])), [layouts])
  const skillMap = useMemo(() => new Map(skills.map((skill) => [skill.id, skill])), [])

  const activeId = hovered ?? selectedId
  const active = activeId ? skillMap.get(activeId) : undefined
  const related = new Set(active?.relatedSkills ?? [])
  if (active) related.add(active.id)

  const edges = useMemo(() => {
    if (!active) return []
    return active.relatedSkills
      .map((id) => {
        const from = byId.get(active.id)
        const to = byId.get(id)
        if (!from || !to) return null
        return { id, from, to }
      })
      .filter((edge): edge is { id: string; from: (typeof layouts)[number]; to: (typeof layouts)[number] } =>
        Boolean(edge),
      )
  }, [active, byId])

  return (
      <motion.div
        ref={fieldRef}
        className="atlas-canvas relative w-full overflow-hidden rounded-2xl border border-border bg-surface/50"
        animate={{ height: fieldHeight }}
        transition={{ duration: reduce ? 0 : 0.45 }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between px-6 py-5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span>{filter === 'all' ? 'All systems' : filter}</span><span>{visibleSkills.length} nodes</span>
        </div>
        <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
          {edges.map((edge) => (
            <motion.line
              key={`${activeId}-${edge.id}`}
              x1={edge.from.x}
              y1={edge.from.y}
              x2={edge.to.x}
              y2={edge.to.y}
              stroke="var(--primary)"
              strokeWidth="1"
              initial={reduce ? false : { opacity: 0, pathLength: 0 }}
              animate={{ opacity: 0.55, pathLength: 1 }}
              transition={{ duration: reduce ? 0 : 0.45 }}
            />
          ))}
        </svg>
        <AnimatePresence>
        {visibleSkills.map((skill, index) => {
          const layout = byId.get(skill.id)
          if (!layout) return null
          const isActive = activeId === skill.id
          const isRelated = !activeId || related.has(skill.id)
          const filteredOut = filter !== 'all' && skill.category !== filter
          const prominence = isActive ? 1 : isRelated && !filteredOut ? 0.92 : 0.28
          return (
            <SkillNode
              key={skill.id}
              skill={skill}
              index={index}
              x={layout.x}
              y={layout.y}
              r={layout.r}
              prominence={prominence}
              selected={selectedId === skill.id}
              highlighted={isActive || Boolean(activeId && isRelated)}
              reduce={reduce}
              onHover={setHovered}
              onSelect={onSelect}
            />
          )
        })}
        </AnimatePresence>
      </motion.div>
  )
}

function SkillNode({
  skill,
  index,
  highlighted,
  x,
  y,
  r,
  prominence,
  selected,
  reduce,
  onHover,
  onSelect,
}: {
  skill: Skill
  index: number
  highlighted: boolean
  x: number
  y: number
  r: number
  prominence: number
  selected: boolean
  reduce: boolean
  onHover: (id: string | null) => void
  onSelect: (id: string | null) => void
}) {
  const lines = wrapLabel(skill.name)
  const size = r * 2

  return (
    <motion.button
      type="button"
      aria-pressed={selected}
      aria-label={`${skill.name}. ${describeSkill(skill)}`}
      className={cn(
        'skill-orb absolute top-0 left-0 flex items-center justify-center rounded-full border bg-surface font-mono text-[11px] leading-[1.4] text-foreground',
        highlighted ? 'border-primary/60' : 'border-foreground/15',
        'focus-visible:z-10',
      )}
      style={{ width: size, height: size }}
      initial={reduce ? false : { opacity: 0, scale: 0.5, x: x - r, y: y - r }}
      exit={{ opacity: 0, scale: reduce ? 1 : 0.5 }}
      animate={{
        x: x - r,
        y: y - r,
        scale: selected ? 1.08 : 1,
        opacity: prominence,
        zIndex: selected ? 8 : 1,
      }}
      transition={
        reduce
          ? { duration: 0 }
          : { opacity: { duration: 0.25 }, scale: { delay: Math.min(index * 0.008, 0.35) }, type: 'spring', stiffness: 180, damping: 22, mass: 0.8 }
      }
      onPointerEnter={() => onHover(skill.id)}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(skill.id)}
      onBlur={() => onHover(null)}
      onClick={() => onSelect(selected ? null : skill.id)}
    >
      <span className="flex w-full flex-col items-center px-1">
        {lines.map((line) => (
          <span key={line} className="block max-w-full truncate">
            {line}
          </span>
        ))}
      </span>
    </motion.button>
  )
}
