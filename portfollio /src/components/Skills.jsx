import { motion } from 'framer-motion'
import { skills } from '../data/site'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import { TechIcon } from './Icons'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const groups = ['Frontend', 'Workflow']

export default function Skills() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="skills" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          title="MY TECH STACK"
          copy="The tools I use to design, build, and refine modern frontend experiences."
        />

        <div className="space-y-10">
          {groups.map((group) => {
            const items = skills.filter((skill) => skill.group === group)
            const isWorkflow = group === 'Workflow'

            return (
              <div key={group}>
                <div className="mb-4 flex items-center gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
                    {group}
                  </p>
                  <span className="h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
                </div>

                <div
                  className={
                    isWorkflow
                      ? 'mx-auto grid w-full gap-4 sm:grid-cols-2 lg:w-[calc((100%-2rem)*2/3+1rem)]'
                      : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
                  }
                >
                  {items.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      className="h-full"
                      initial={reduced ? false : { opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: reduced ? 0 : index * 0.05 }}
                    >
                      <TiltCard className="h-full">
                        <article className="glass-card group flex h-full min-h-[7.25rem] items-center gap-4 rounded-[1.45rem] px-5 py-4 transition duration-300 hover:border-accent/50 hover:shadow-[0_0_32px_rgba(155,92,255,0.22)]">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/20 to-white/5 transition group-hover:border-accent/50 group-hover:shadow-[0_0_18px_rgba(155,92,255,0.35)]">
                            <TechIcon name={skill.icon} className="h-8 w-8" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-base font-semibold leading-6 text-white">{skill.name}</h3>
                            <p className="mt-1 text-sm leading-6 text-muted">{skill.detail}</p>
                          </div>
                        </article>
                      </TiltCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
