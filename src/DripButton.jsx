import { useEffect, useRef } from 'react'

function DripButton({ children, href, className = '', ...props }) {
  const Tag = href ? 'a' : 'button'
  const buttonRef = useRef(null)

  useEffect(() => {
    const button = buttonRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!button || !('IntersectionObserver' in window)) return

    let inView = false
    let playedThisAppearance = false
    let lastPlayed = -Infinity
    let pending
    let finish

    function scheduleGlimmer() {
      window.clearTimeout(pending)
      pending = window.setTimeout(() => {
        if (!inView || playedThisAppearance || motion.matches) return
        for (let node = button; node; node = node.parentElement) {
          const style = window.getComputedStyle(node)
          if (node.inert || style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) === 0) return
        }
        if (performance.now() - lastPlayed < 4000) return
        playedThisAppearance = true
        lastPlayed = performance.now()
        button.classList.add('is-glimmering')
        finish = window.setTimeout(() => button.classList.remove('is-glimmering'), 1000)
      }, 400)
    }

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRatio >= .7
      if (!visible) playedThisAppearance = false
      inView = visible
      scheduleGlimmer()
    }, { threshold: [0, .7] })
    observer.observe(button)

    // The loader and cart can reveal a button without changing its position.
    const visibilityObserver = new MutationObserver((records) => {
      if (records.some(({ target }) => target !== button && target.contains(button))) {
        scheduleGlimmer()
      }
    })
    visibilityObserver.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'inert', 'style'],
    })

    return () => {
      observer.disconnect()
      visibilityObserver.disconnect()
      window.clearTimeout(pending)
      window.clearTimeout(finish)
      button.classList.remove('is-glimmering')
    }
  }, [])

  return (
    <Tag
      {...props}
      ref={buttonRef}
      href={href}
      className={`drip-button ${className}`}
      {...(!href ? { type: 'button' } : {})}
    >
      <span className="drip-button-mark" aria-hidden="true">CD</span>
      <span>{children}</span>
      <span className="drip-button-stitch" aria-hidden="true" />
    </Tag>
  )
}

export default DripButton
