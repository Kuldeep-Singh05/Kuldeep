export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return

  const top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - 100))
  const start = window.scrollY
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })

  if (reduce) return

  window.setTimeout(() => {
    if (Math.abs(window.scrollY - start) < 2 && Math.abs(top - start) > 2) {
      window.scrollTo({ top, behavior: 'auto' })
    }
  }, 450)
}
