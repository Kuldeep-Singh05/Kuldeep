import { motion } from 'framer-motion'
import { BookOpen, Code2, MonitorSmartphone, WandSparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { site } from '../data/site'
import { TechIcon } from './Icons'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const highlights = [
  {
    title: 'Clean frontend craft',
    text: 'Readable structure, reusable components, and interfaces that stay easy to maintain.',
    icon: Code2,
  },
  {
    title: 'Responsive layouts',
    text: 'Screens are planned so the same experience stays clear on desktop, tablet, and mobile.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Thoughtful interaction',
    text: 'Motion and hover details guide attention without pulling focus away from the content.',
    icon: WandSparkles,
  },
  {
    title: 'Continuous learning',
    text: 'I keep practicing modern frontend techniques and improving the quality of each project.',
    icon: BookOpen,
  },
]

const stack = [
  { name: 'HTML', icon: 'html' },
  { name: 'CSS', icon: 'css' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'React', icon: 'react' },
  { name: 'Tailwind', icon: 'tailwind' },
]

export default function About() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="about" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          title="ABOUT ME"
          copy="I build clean, responsive interfaces with careful layout and thoughtful interaction."
        />

        <div className="grid items-stretch gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.article
            className="glass-card relative flex h-full flex-col overflow-hidden rounded-[1.7rem] p-6 sm:p-8"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />

            <div className="relative flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-gradient-to-br from-accent/30 to-white/5 font-display text-xl font-extrabold text-white shadow-[0_0_28px_rgba(155,92,255,0.28)]">
                KS
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
                  {site.role}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                  {site.name}
                </h3>
              </div>
            </div>

            <h4 className="relative mt-6 font-display text-2xl font-semibold leading-snug tracking-[-0.03em] text-white">
              Interfaces that feel clear, calm, and easy to use.
            </h4>
            <p className="relative mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              I&apos;m {site.name}, a {site.role}. I care about how a website looks, how it responds,
              and how it feels when someone actually uses it. My work brings together semantic markup,
              responsive layout, and interaction that supports the content.
            </p>
            <p className="relative mt-3 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              I enjoy turning an idea into a polished screen through typography, spacing, and small
              motion details. I keep learning and refining my skills so each project feels sharper
              than the last.
            </p>

            <div className="relative mt-auto flex flex-wrap gap-2 pt-6">
              {stack.map((item) => (
                <span
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-sm text-white"
                >
                  <TechIcon name={item.icon} className="h-4 w-4" />
                  {item.name}
                </span>
              ))}
            </div>
          </motion.article>

          <div className="grid h-full auto-rows-fr gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.article
                  key={item.title}
                  className="glass-card flex h-full flex-col rounded-[1.5rem] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_0_28px_rgba(155,92,255,0.16)]"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: reduced ? 0 : index * 0.06 }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/25 bg-accent/15 text-accent-soft">
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-semibold tracking-[0.18em] text-accent-soft/80">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                  <span className="mt-auto pt-5">
                    <span className="block h-px w-12 bg-gradient-to-r from-accent/70 to-transparent" />
                  </span>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
