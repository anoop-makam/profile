import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { journey } from '@/data/journey'
import { getSkill } from '@/data/skills'
import { formatRange } from '@/lib/dates'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'
import type { JourneyEvent } from '@/types'

const current = journey.filter((event) => event.id === 'gm' || event.id === 'utaustin')
const past = journey.filter((event) => !current.includes(event))

export function JourneyPage() {
  const reduce = useReducedMotion()
  const location = useLocation()
  const [active, setActive] = useState(journey[0]?.id ?? '')
  const itemRefs = useRef<Record<string, HTMLElement | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id.replace('journey-', ''))
      },
      { rootMargin: '-25% 0px -35% 0px', threshold: [0.15, 0.4, 0.7] },
    )
    for (const node of Object.values(itemRefs.current)) if (node) observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!location.hash) return
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  }, [location.hash, reduce])

  const activeIndex = past.findIndex((event) => event.id === active)
  const progress = activeIndex < 0 ? 0 : (activeIndex + 1) / past.length

  function card(event: JourneyEvent, isCurrent = false) {
    return <JourneyCard key={event.id} event={event} current={isCurrent} active={event.id === active} reduce={reduce}
      onNode={(node) => { itemRefs.current[event.id] = node }} />
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl gap-14 px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <nav className="sticky top-28 hidden h-fit w-40 shrink-0 flex-col gap-1 lg:flex" aria-label="Journey index">
        <p className="mb-3 px-2 font-mono text-xs text-muted-foreground">Present to past</p>
        {journey.map((event) => (
          <button key={event.id} type="button" onClick={() => itemRefs.current[event.id]?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })}
            className={cn('rounded-md px-2 py-2 text-left font-mono text-xs tracking-[0.12em] uppercase transition-colors', active === event.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground')}>
            {event.indexLabel}
          </button>
        ))}
      </nav>

      <div className="min-w-0 flex-1">
        <p className="eyebrow">Present to past</p>
        <h1 className="mt-5 max-w-2xl text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          Building now.<span className="mt-2 block text-muted-foreground">The path behind it.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">Software engineering at General Motors, alongside a master’s in Artificial Intelligence at UT Austin.</p>

        <section className="mt-14" aria-labelledby="current-heading">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 id="current-heading" className="text-2xl tracking-tight">Now, in parallel.</h2>
            <span className="font-mono text-xs text-primary">Work + graduate study</span>
          </div>
          <ul className="grid items-start gap-5 xl:grid-cols-2" aria-label="Current work and study">
            {current.map((event) => card(event, true))}
          </ul>
        </section>

        <section className="mt-16 border-t border-border pt-10" aria-labelledby="past-heading">
          <h2 id="past-heading" className="text-2xl tracking-tight">Before this.</h2>
          <p className="mt-3 text-base text-muted-foreground">Earlier work and education, from most recent to first steps.</p>
          <div className="relative mt-8">
            <div className="absolute inset-y-0 left-[11px] w-px bg-border sm:left-[15px]" aria-hidden="true" />
            <motion.div className="absolute inset-y-0 left-[11px] w-px origin-top bg-primary sm:left-[15px]" aria-hidden="true"
              animate={{ scaleY: reduce ? 1 : progress }} transition={{ duration: reduce ? 0 : 0.35 }} />
            <ol className="space-y-10 sm:space-y-14" aria-label="Earlier experience">
              {past.map((event) => card(event))}
            </ol>
          </div>
        </section>
      </div>
    </div>
  )
}

function JourneyCard({ event, current, active, reduce, onNode }: {
  event: JourneyEvent
  current: boolean
  active: boolean
  reduce: boolean
  onNode: (node: HTMLLIElement | null) => void
}) {
  const range = formatRange(event.start, event.end)
  const tech = event.skills.map(getSkill).filter((skill) => skill !== undefined)
  return (
    <motion.li id={`journey-${event.id}`} ref={onNode}
      initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }} transition={{ duration: reduce ? 0 : 0.55 }}
      className={cn('relative rounded-2xl border bg-surface/60 p-6 transition-colors duration-500 sm:p-8',
        active ? 'border-primary/25' : 'border-border',
        !current && 'grid gap-6 pl-12 sm:pl-16 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-10')}>
      {!current && <span className={cn('absolute top-8 left-0 size-6 rounded-full border bg-background sm:size-8', active ? 'border-primary' : 'border-border')} aria-hidden="true" />}
      <div>
        <p className={current ? 'eyebrow' : 'mono-kicker'}>{event.milestone ?? event.type}</p>
        <p className="mt-3 font-mono text-xs text-muted-foreground">{range}</p>
        <h3 className="mt-3 text-2xl tracking-tight sm:text-3xl">{event.organization}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{event.title}{event.location ? ` · ${event.location}` : ''}</p>
        <p className="mt-5 text-lg leading-7">{event.headline}</p>
      </div>
      <div className={current ? 'mt-6' : undefined}>
        <p className="text-base leading-7 text-muted-foreground">{event.description}</p>
        {tech.length > 0 && <div className="mt-6">
          <p className="mono-kicker">{current ? 'In practice' : 'Skills used'}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {tech.map((skill) => <li key={skill.id}><Link to={`/?skill=${skill.id}`} className="inline-flex rounded-md border border-border bg-raised px-2.5 py-1 font-mono text-xs tracking-wide text-foreground hover:border-primary/40">{skill.name}</Link></li>)}
          </ul>
        </div>}
      </div>
    </motion.li>
  )
}
