import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

// גלילה לראש העמוד במעבר בין עמודים, או לעוגן אם יש בכתובת
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  const previousPath = useRef(pathname)

  useEffect(() => {
    // מעבר בין עמודים מיידי; באותו עמוד לפי ה-CSS (חלק)
    const behavior: ScrollBehavior = previousPath.current === pathname ? 'auto' : 'instant'
    previousPath.current = pathname
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
