import { useEffect, useRef, useState } from 'react'

function useInView(ref) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])

  return inView
}

function Challenge18_useInView() {
  const targetRef = useRef(null)
  const inView = useInView(targetRef)

  return (
    <div style={{ height: 240, overflow: 'auto', border: '1px solid #ddd' }}>
      <div style={{ height: 200, padding: 8 }}>Scroll down</div>
      <div
        ref={targetRef}
        style={{ height: 60, margin: 8, background: '#f3f4f6' }}
      >
        In view: {inView ? 'true' : 'false'}
      </div>
      <div style={{ height: 200 }}></div>
    </div>
  )
}

export default Challenge18_useInView
