import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { SkillConstellation } from '@/components/skills/SkillConstellation'
import { SkillDetail } from '@/components/skills/SkillDetail'
import { SkillFilters } from '@/components/skills/SkillFilters'
import { SkillHero } from '@/components/skills/SkillHero'
import { SkillMobileList } from '@/components/skills/SkillMobileList'
import { resolveSkillId } from '@/data/aliases'
import { categories, skills, getSkill, type SkillCategory } from '@/data/skills'
import { useMediaQuery, useReducedMotion } from '@/hooks/useMediaQuery'

type Filter = 'all' | SkillCategory

export function SkillsPage() {
  const reduce = useReducedMotion()
  const [params, setParams] = useSearchParams()
  const desktop = useMediaQuery('(min-width: 960px)')
  const [filter, setFilter] = useState<Filter>('all')
  const requested = resolveSkillId(params.get('skill'))
  const selectedId = requested && getSkill(requested) ? requested : null

  const select = useCallback(
    (id: string | null) => {
      const next = new URLSearchParams(params)
      if (id) next.set('skill', id)
      else next.delete('skill')
      setParams(next, { replace: true })
    },
    [params, setParams],
  )

  useEffect(() => {
    if (requested && !getSkill(requested)) {
      const next = new URLSearchParams(params)
      next.delete('skill')
      setParams(next, { replace: true })
    }
  }, [requested, params, setParams])

  const selected = selectedId ? getSkill(selectedId) : undefined

  useEffect(() => {
    if (selected && filter !== 'all' && selected.category !== filter) setFilter('all')
  }, [selected, filter])

  const applyFilter = useCallback(
    (next: Filter) => {
      setFilter(next)
      if (next !== filter && selectedId) select(null)
    },
    [filter, select, selectedId],
  )

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-10 sm:gap-10 sm:px-8 lg:px-12 lg:py-14">
      <SkillHero />
      <section id="skills" className="scroll-mt-28 border-t border-border pt-10 sm:pt-14" aria-labelledby="skills-title">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">The engineering atlas</p>
            <h2 id="skills-title" className="mt-3 text-3xl tracking-tight sm:text-5xl">A connected skill set.</h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">Explore the tools behind the work. Select a skill to discover its story and the systems it connects to.</p>
          </div>
          <p className="font-mono text-xs text-muted-foreground">{skills.length} skills <span className="px-2 text-faint">/</span> {categories.length} disciplines</p>
        </div>
        <SkillFilters value={filter} onChange={applyFilter} />
      </section>

      {desktop ? (
        <motion.div
          className="relative grid min-h-[32rem] items-start"
          initial={false}
          animate={{
            gridTemplateColumns: selected ? 'minmax(0, 1fr) 352px' : 'minmax(0, 1fr) 0px',
            columnGap: selected ? '20px' : '0px',
          }}
          transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <SkillConstellation filter={filter} selectedId={selectedId} onSelect={select} />
          <AnimatePresence mode="popLayout">
            {selected && (
              <motion.div
                key="skill-panel"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : 24 }}
                transition={{ duration: reduce ? 0 : 0.3 }}
                className="sticky top-28 min-h-0 min-w-0 overflow-hidden rounded-2xl border border-primary/15 shadow-2xl"
              >
                <SkillDetail skill={selected} onClose={() => select(null)} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        <SkillMobileList
          filter={filter}
          selectedId={selectedId}
          onSelect={(id) => select(id)}
          onClose={() => select(null)}
        />
      )}
    </div>
  )
}
