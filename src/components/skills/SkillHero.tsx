import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import headshot from '@/assets/headshot-anoop.jpeg'
import { profile } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useMediaQuery'

export function SkillHero() {
  const reduce = useReducedMotion()
  return (
    <section className="hero-grid relative grid items-center gap-14 pb-8 pt-4 md:grid-cols-[1.35fr_0.8fr] md:gap-16 md:pb-16 md:pt-10" aria-labelledby="intro-title">
      <div className="relative z-10">
        <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">Engineer by craft. Curious by default.</motion.p>
        <motion.h1 id="intro-title" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.08 }} className="mt-7 text-[clamp(4rem,9vw,8rem)] leading-[0.94] tracking-[-0.07em]">
          {profile.short}<br /><span className="name-outline">Makam.</span>
        </motion.h1>
        <motion.div initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.2 }}>
          <p className="mt-8 max-w-lg text-xl leading-relaxed tracking-tight sm:text-2xl">Building systems.<br /><span className="text-muted-foreground">Exploring intelligence.</span></p>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">{profile.line}</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a href="#skills" className="primary-link">Explore my skills <ChevronDown className="size-4" /></a>
            <Link to="/journey" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Follow the journey</Link>
          </div>
        </motion.div>
      </div>
      <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: reduce ? 0 : 1 }} className="portrait-stage relative mx-auto w-full max-w-[320px] md:max-w-none">
        <div className="portrait-orbit orbit-one" aria-hidden="true" />
        <div className="portrait-orbit orbit-two" aria-hidden="true" />
        <div className="portrait-frame relative overflow-hidden rounded-[2rem] border border-foreground/15">
          <img src={headshot} alt="Anoop Makam" width={360} height={450} fetchPriority="high" className="aspect-[4/5] w-full object-cover object-[50%_55%]" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-6 pb-6 pt-20 text-white">
            <p className="text-lg font-medium">Software engineer</p>
            <p className="mt-1 font-mono text-xs text-white/70">General Motors · Austin, TX</p>
          </div>
        </div>
        <div className="portrait-note absolute -bottom-12 left-6 rounded-2xl border border-primary/20 bg-background/90 px-5 py-3 shadow-xl backdrop-blur-xl">
          <span className="block text-xs text-muted-foreground">Currently exploring</span>
          <span className="mt-1 block text-sm font-medium text-primary">Artificial intelligence</span>
        </div>
      </motion.div>
    </section>
  )
}
