import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SkillConstellation } from '@/components/skills/SkillConstellation'
import { SkillDetail } from '@/components/skills/SkillDetail'
import { SkillFilters } from '@/components/skills/SkillFilters'
import { SkillHero } from '@/components/skills/SkillHero'
import { SkillMobileList } from '@/components/skills/SkillMobileList'
import { resolveSkillId } from '@/data/aliases'
import { getSkill, type SkillCategory } from '@/data/skills'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

type Filter = 'all' | SkillCategory

export function SkillsPage() {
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

  const applyFilter = useCallback(
    (next: Filter) => {
      setFilter(next)
      if (next !== filter && selectedId) select(null)
    },
    [filter, select, selectedId],
  )

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:gap-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-10 sm:gap-14">
        <SkillHero />
        <div className="flex flex-col items-start gap-5 border-y border-border py-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Select a skill to see how I’ve used it.
          </p>
          <SkillFilters value={filter} onChange={applyFilter} />
        </div>
      </div>

      {desktop ? (
        <div
          className={cn(
            'relative grid min-h-[32rem] grid-cols-1 overflow-hidden',
            selected && 'min-[960px]:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]',
          )}
        >
          <SkillConstellation filter={filter} selectedId={selectedId} onSelect={select} />
          {selected && (
            <div className="min-h-0 min-w-0">
              <SkillDetail skill={selected} onClose={() => select(null)} />
            </div>
          )}
        </div>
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
