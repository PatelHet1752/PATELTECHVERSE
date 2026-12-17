import { useEffect, useRef } from 'react'

/**
 * Lightweight, GPU-friendly ambient particle network for the futuristic dark-navy theme.
 * Automatically disables animation if the user prefers reduced motion.
 */
export default function TechBackground({ showParticles = true }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!showParticles) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let particles = []
    let width = 0
    let height = 0

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Keep particle count subtle for calm studio depth
      const count = width < 768 ? 16 : 26
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.6 + 0.8,
        color: i % 3 === 0 ? 'rgba(139, 92, 246, 0.55)' : i % 2 === 0 ? 'rgba(0, 217, 255, 0.55)' : 'rgba(8, 123, 255, 0.55)',
      }))
    }

    const draw = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(draw)
        return
      }

      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.08
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(0, 217, 255, ${alpha})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    init()
    draw()

    window.addEventListener('resize', init)
    return () => {
      window.removeEventListener('resize', init)
      cancelAnimationFrame(animationFrameId)
    }
  }, [showParticles])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#050816]" />
      <div className="tech-grid-bg absolute inset-0 opacity-60" />

      {/* Ambient radial lighting */}
      <div className="absolute -top-40 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-[#087BFF]/14 blur-[140px]" />
      <div className="absolute top-[30%] -right-32 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/14 blur-[140px]" />
      <div className="absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#00D9FF]/10 blur-[140px]" />

      {showParticles && <canvas ref={canvasRef} className="absolute inset-0 opacity-85" />}
    </div>
  )
}
