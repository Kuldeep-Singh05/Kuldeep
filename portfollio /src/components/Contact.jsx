import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { GithubIcon, LinkedinIcon } from './Icons'
import { site, socials } from '../data/site'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const channels = [
  { key: 'github', label: 'GitHub', hint: 'Code and project repositories', icon: GithubIcon, value: socials.github },
  { key: 'linkedin', label: 'LinkedIn', hint: 'Professional profile', icon: LinkedinIcon, value: socials.linkedin },
  { key: 'email', label: 'Email', hint: 'Direct message', icon: Mail, value: socials.email },
]

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message with at least 10 characters.'
  }
  return errors
}

function channelHref(key, value) {
  if (!value) return ''
  if (key === 'email') return value.startsWith('mailto:') ? value : `mailto:${value}`
  return value
}

export default function Contact() {
  const reduced = usePrefersReducedMotion()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      setStatus('')
      return
    }

    setStatus(
      'This form is not connected to an email service yet, so your message was not sent. Please use the social links once they are added, or reach out through a channel you already have.',
    )
  }

  const fieldClass = 'field-input mt-2 text-sm'

  return (
    <section id="contact" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          title="LET’S WORK TOGETHER"
          copy="Have a role, project, or collaboration in mind? Send a note and I will follow up as soon as I can."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.aside
            className="glass-card flex h-full flex-col rounded-[1.7rem] p-6 sm:p-7"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
              {site.role}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-white">Let&apos;s connect</h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              Open to frontend roles, internships, and collaborative projects. Send a message with
              the form and I will follow up.
            </p>

            <ul className="mt-6 space-y-3">
              {channels.map(({ key, label, hint, icon: Icon, value }) => {
                const href = channelHref(key, value)
                const content = (
                  <>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent-soft">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-white">{label}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted">
                        {value || `${hint} · not added yet`}
                      </span>
                    </span>
                  </>
                )

                return (
                  <li key={key}>
                    {href ? (
                      <a
                        href={href}
                        target={key === 'email' ? undefined : '_blank'}
                        rel={key === 'email' ? undefined : 'noopener noreferrer'}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3 transition hover:border-accent/40 hover:bg-accent/10"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3">
                        {content}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>

            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent-soft lg:mt-auto"
            >
              Download Resume
              <Download size={16} />
            </a>
          </motion.aside>

          <motion.form
            className="glass-card rounded-[1.7rem] p-6 sm:p-8"
            onSubmit={onSubmit}
            noValidate
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white">Send a message</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Share a few details and I will get back to you.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-muted">
                Name
                <input
                  className={fieldClass}
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
                {errors.name ? <span className="mt-1 block text-xs text-accent-soft">{errors.name}</span> : null}
              </label>
              <label className="block text-sm text-muted">
                Email
                <input
                  className={fieldClass}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  autoComplete="email"
                  placeholder="you@email.com"
                  required
                />
                {errors.email ? <span className="mt-1 block text-xs text-accent-soft">{errors.email}</span> : null}
              </label>
            </div>

            <label className="mt-4 block text-sm text-muted">
              Subject
              <input
                className={fieldClass}
                name="subject"
                value={form.subject}
                onChange={onChange}
                placeholder="What is this about?"
                required
              />
              {errors.subject ? (
                <span className="mt-1 block text-xs text-accent-soft">{errors.subject}</span>
              ) : null}
            </label>

            <label className="mt-4 block text-sm text-muted">
              Message
              <textarea
                className={`${fieldClass} min-h-32 resize-y`}
                name="message"
                value={form.message}
                onChange={onChange}
                placeholder="Write your message"
                required
              />
              {errors.message ? (
                <span className="mt-1 block text-xs text-accent-soft">{errors.message}</span>
              ) : null}
            </label>

            <button
              type="submit"
              className="glow-btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8a4af0] sm:w-auto"
            >
              Send Message
              <Send size={16} />
            </button>

            {status ? (
              <p className="mt-4 text-sm leading-6 text-muted" role="status">
                {status}
              </p>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
