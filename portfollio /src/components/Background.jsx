import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

export default function Background() {
  const reduced = usePrefersReducedMotion()

  return (
    <div
      className={`ambient-stage pointer-events-none fixed inset-0 -z-10 overflow-hidden ${
        reduced ? 'ambient-stage-static' : ''
      }`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-void" />
      <div className="ambient-wash" />
      <div className="site-grid" />
      <span className="ambient-orb ambient-orb-a" />
      <span className="ambient-orb ambient-orb-b" />
      <span className="ambient-orb ambient-orb-c" />
      <span className="ambient-orb ambient-orb-d" />
      <div className="ambient-sheen" />
    </div>
  )
}
