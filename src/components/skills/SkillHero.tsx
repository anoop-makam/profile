import headshot from '@/assets/headshot-anoop.jpeg'
import { profile } from '@/data/profile'

export function SkillHero() {
  return (
    <div className="flex max-w-4xl flex-col items-start gap-8 sm:flex-row sm:items-center sm:gap-10 lg:gap-14">
      <img
        src={headshot}
        alt="Anoop Makam"
        width={160}
        height={200}
        fetchPriority="high"
        className="h-40 w-32 shrink-0 rounded-xl border border-border object-cover object-[50%_55%] md:h-50 md:w-40"
      />
      <div className="min-w-0">
        <p className="mono-kicker leading-relaxed">{profile.kicker}</p>
        <h1 className="mt-5 text-[clamp(2.8rem,7vw,5.5rem)] leading-[1.05] tracking-[-0.04em]">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
          {profile.line}
        </p>
      </div>
    </div>
  )
}
