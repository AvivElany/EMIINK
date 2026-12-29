import { useEffect } from 'react'
import { useLocation } from 'react-router'

// גלילה לראש העמוד במעבר בין עמודים, או לעוגן אם יש בכתובת
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
