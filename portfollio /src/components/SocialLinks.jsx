import { Mail } from 'lucide-react'
import { socials } from '../data/site'
import { GithubIcon, LinkedinIcon } from './Icons'

function resolveHref(type, value) {
  if (!value) return '#contact'
  if (type === 'email') return value.startsWith('mailto:') ? value : `mailto:${value}`
  return value
}

function isExternal(type, value) {
  return Boolean(value) && type !== 'email'
}

export default function SocialLinks({ size = 'md' }) {
  const items = [
    { key: 'github', label: 'GitHub', icon: GithubIcon, value: socials.github },
    { key: 'linkedin', label: 'LinkedIn', icon: LinkedinIcon, value: socials.linkedin },
    { key: 'email', label: 'Email', icon: Mail, value: socials.email },
  ]

  const box = size === 'lg' ? 'h-12 w-12' : 'h-11 w-11'

  return (
    <ul className="flex items-center gap-3">
      {items.map(({ key, label, icon: Icon, value }) => {
        const href = resolveHref(key, value)
        const pending = !value
        return (
          <li key={key}>
            <a
              href={href}
              className={`inline-flex ${box} items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-soft hover:shadow-[0_0_24px_rgba(155,92,255,0.35)]`}
              aria-label={
                pending
                  ? `${label} link not added yet. Update src/data/site.js`
                  : label
              }
              title={pending ? `Add your ${label} URL in src/data/site.js` : label}
              target={isExternal(key, value) ? '_blank' : undefined}
              rel={isExternal(key, value) ? 'noopener noreferrer' : undefined}
            >
              <Icon size={18} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
