import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { projects } from '../data/site'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import { GithubIcon } from './Icons'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

function ProjectLink({ href, children, label }) {
  if (!href) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-muted/80"
        title={`Add the ${label} URL in src/data/site.js`}
      >
        {children}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:border-accent hover:text-accent-soft"
    >
      {children}
    </a>
  )
}

export default function Projects() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="projects" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          title="FEATURED PROJECTS"
          copy="Frontend projects built around clear layout, responsive screens, and practical user flows."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={
                index === projects.length - 1
                  ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] xl:col-span-1 xl:mx-0 xl:w-auto'
                  : ''
              }
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: reduced ? 0 : index * 0.08 }}
            >
              <TiltCard className="h-full">
                <article className="glass-card group flex h-full flex-col overflow-hidden rounded-[1.7rem] transition duration-300 hover:border-accent/45 hover:shadow-[0_0_40px_rgba(155,92,255,0.2)]">
                  <div className="relative h-52 overflow-hidden bg-[#0c0c16] sm:h-56">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080810]/80 via-[#080810]/10 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#080810]/70 px-2.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white">{project.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent-soft"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <ProjectLink href={project.liveUrl} label="live demo">
                        Live Demo
                        <ExternalLink size={14} />
                      </ProjectLink>
                      <ProjectLink href={project.githubUrl} label="GitHub">
                        GitHub
                        <GithubIcon size={14} />
                      </ProjectLink>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
