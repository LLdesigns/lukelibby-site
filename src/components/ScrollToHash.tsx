import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** On route change: jump to top, or to a hash target when one is present. */
export function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.replace('#', ''))
      const go = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
          return true
        }
        return false
      }
      requestAnimationFrame(() => {
        if (go()) return
        // Hash targets on the landing can mount a beat later.
        window.setTimeout(go, 50)
      })
      return
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
