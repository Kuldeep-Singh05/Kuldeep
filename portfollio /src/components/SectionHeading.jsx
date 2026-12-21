import { motion } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

export default function SectionHeading({ kicker, title, copy }) {
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      className="mx-auto mb-12 max-w-4xl text-center"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {kicker ? (
        <p className="section-kicker mb-3 text-xs font-semibold uppercase text-accent-soft">
          {kicker}
        </p>
      ) : null}
      <h2 className="font-display text-[2rem] font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <span className="section-title-rule" aria-hidden="true" />
      {copy ? <p className="mt-4 text-base leading-7 text-muted">{copy}</p> : null}
    </motion.div>
  )
}
