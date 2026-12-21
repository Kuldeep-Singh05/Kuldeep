import { site } from '../data/site'
import SocialLinks from './SocialLinks'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative py-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="section-shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-semibold tracking-[-0.03em] text-white">
            KS<span className="text-accent">.</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            {site.name} · {site.role}
          </p>
        </div>
        <SocialLinks />
        <p className="text-sm text-muted">© {year} {site.name}</p>
      </div>
    </footer>
  )
}
