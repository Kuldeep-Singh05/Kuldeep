import { useEffect, useState } from 'react'

export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] ?? 'home')

  useEffect(() => {
    const update = () => {
      const marker = window.scrollY + Math.min(180, window.innerHeight * 0.28)
      let current = ids[0] ?? 'home'

      ids.forEach((id) => {
        const element = document.getElementById(id)
        if (element && element.offsetTop <= marker) current = id
      })

      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
