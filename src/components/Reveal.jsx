import { useLayoutEffect, useRef } from 'react'

export default function Reveal({ as: Tag = 'div', children, ...props }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!('IntersectionObserver' in window)) return undefined
    if (element.getBoundingClientRect().top < window.innerHeight) return undefined

    element.dataset.reveal = 'pending'
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.reveal = 'shown'
      observer.disconnect()
    }, { rootMargin: '0px 0px -8% 0px' })
    observer.observe(element)

    return () => {
      observer.disconnect()
      delete element.dataset.reveal
    }
  }, [])

  return <Tag ref={ref} {...props}>{children}</Tag>
}
