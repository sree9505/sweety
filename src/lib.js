import { useEffect, useRef } from 'react'
// ---- Music (single shared audio object) ----
export const audio = typeof Audio !== 'undefined' ? new Audio() : null
if (audio) { audio.loop = true; audio.volume = 0.6 }
// ---- Confetti (dependency-free canvas) ----
export function fireConfetti(count = 160) {
  const c = document.createElement('canvas')
  Object.assign(c.style, { position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:90 })
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c)
  const ctx = c.getContext('2d')
  const cols = ['#f6d5d9','#d98a9b','#c9a45c','#ecd9ae','#d9cdea','#fffaf1']
  const ps = Array.from({ length: count }, () => ({
    x: c.width / 2 + (Math.random() - .5) * 120, y: c.height * .6,
    vx: (Math.random() - .5) * 16, vy: -Math.random() * 18 - 6, g: .35 + Math.random() * .2,
    s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .3,
    c: cols[(Math.random() * cols.length) | 0], heart: Math.random() < .25,
  }))
  let f = 0
  const tick = () => {
    ctx.clearRect(0, 0, c.width, c.height)
    ps.forEach(p => {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c
      ctx.globalAlpha = Math.max(0, 1 - f / 170)
      if (p.heart) { ctx.font = `${p.s * 2}px serif`; ctx.fillText('♥', 0, 0) } else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
      ctx.restore()
    })
    if (++f < 170) requestAnimationFrame(tick); else c.remove()
  }
  tick()
}
// ---- Mark a section as "visited" when ~40% is on screen ----
export function useVisit(id, onVisit) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { onVisit(id); io.disconnect() } }, { threshold: .35 })
    io.observe(el); return () => io.disconnect()
  }, [id, onVisit])
  return ref
}
