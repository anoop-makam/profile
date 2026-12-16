import { skillNotes } from '@/data/skillNotes'
import type { Skill } from '@/types'

export function describeSkill(skill: Skill, contextIndex = 0): string {
  const description = skill.contexts[contextIndex]?.description.trim() ?? ''
  const note = contextIndex === 0 ? skillNotes[skill.id]?.trim() : undefined
  if (!note) return description
  if (!description) return note
  const separator = /[.!?]$/u.test(description) ? ' ' : '. '
  return `${description}${separator}${note}`
}
