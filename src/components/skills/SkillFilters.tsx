import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { Button } from '@/components/ui/button'
import { filters, type SkillCategory } from '@/data/skills'
import { cn } from '@/lib/utils'

type Filter = 'all' | SkillCategory

export function SkillFilters({
  value,
  onChange,
}: {
  value: Filter
  onChange: (value: Filter) => void
}) {
  const reduce = useReducedMotion()
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
      {filters.map((item) => {
        const id = item.id as Filter
        const active = value === id
        return (
          <Button
            key={item.id}
            type="button"
            size="sm"
            variant="ghost"
            aria-pressed={active}
            onClick={() => onChange(id)}
            className={cn(
              'relative isolate h-11 rounded-full border border-transparent px-4 text-sm font-normal transition-colors hover:border-border',
              active && 'text-primary',
            )}
          >
            {active && <motion.span layoutId="active-skill-filter" className="absolute inset-0 -z-10 rounded-full border border-primary/25 bg-primary/10" transition={{ duration: reduce ? 0 : 0.3 }} />}
            {item.label}
          </Button>
        )
      })}
    </div>
  )
}
