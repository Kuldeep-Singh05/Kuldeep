import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { site } from '../data/site'
import SocialLinks from './SocialLinks'
import AvatarFallback from './AvatarFallback'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const Developer3D = lazy(() => import('./Developer3D'))

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  const fade = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
      }

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-stretch overflow-x-hidden pt-[5.75rem]"
    >
      <div className="section-shell grid w-full items-center gap-4 py-3 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-1 lg:py-0">
        <div className="relative z-10 min-w-0">
          <motion.p
            {...fade}
            transition={{ duration: 0.5 }}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-accent-soft sm:text-sm"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            {...fade}
            transition={{ duration: 0.6, delay: reduced ? 0 : 0.08 }}
            className="hero-name text-[clamp(3.2rem,13.6vw,5.3rem)] lg:text-[clamp(4.8rem,6.7vw,6.35rem)]"
          >
            <span className="hero-name-first">KULDEEP</span>
            <span className="name-gradient">SINGH</span>
          </motion.h1>
          <motion.span
            {...fade}
            transition={{ duration: 0.55, delay: reduced ? 0 : 0.12 }}
            className="hero-name-rule"
            aria-hidden="true"
          />

          <motion.div
            {...fade}
            transition={{ duration: 0.55, delay: reduced ? 0 : 0.16 }}
            className="mt-5"
          >
            <p className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-sm font-semibold tracking-[0.04em] text-accent-soft shadow-[0_0_24px_rgba(155,92,255,0.16)] sm:text-base">
              {site.role}
            </p>
          </motion.div>

          <motion.p
            {...fade}
            transition={{ duration: 0.55, delay: reduced ? 0 : 0.22 }}
            className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8"
          >
            {site.intro}
          </motion.p>

          <motion.div
            {...fade}
            transition={{ duration: 0.55, delay: reduced ? 0 : 0.3 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="glow-btn inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8a4af0]"
            >
              Explore My Work
              <ArrowRight size={16} />
            </a>
            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent-soft"
            >
              Download Resume
              <Download size={16} />
            </a>
          </motion.div>

          <motion.div
            {...fade}
            transition={{ duration: 0.55, delay: reduced ? 0 : 0.38 }}
            className="mt-6"
          >
            <SocialLinks />
          </motion.div>
        </div>

        <div className="relative h-[400px] w-full min-w-0 sm:h-[460px] lg:h-[min(86vh,780px)]">
          <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(155,92,255,0.26),transparent_70%)] blur-3xl" />
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <AvatarFallback />
              </div>
            }
          >
            <Developer3D />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
