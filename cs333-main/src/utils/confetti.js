export function launchConfetti() {
  // to get confetti to launch. used when all assignments are completed
  const canvas = document.createElement('canvas')
  canvas.style.position = 'fixed'
  canvas.style.inset = '0'
  canvas.style.width = '100vw'
  canvas.style.height = '100vh'
  canvas.style.pointerEvents = 'none'
  canvas.style.zIndex = '9999'
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  document.body.appendChild(canvas)

  const ctx = canvas.getContext('2d')
  const colors = ['#7474ee', '#22c55e', '#f59e0b', '#ef4444', '#ec4899', '#38bdf8']

  // Shoot particles up from the bottom center
  const pieces = Array.from({ length: 120 }, () => ({
    x: canvas.width * (0.2 + Math.random() * 0.6),
    y: canvas.height + 10,
    vx: (Math.random() - 0.5) * 12,
    vy: -(Math.random() * 14 + 10),
    size: Math.random() * 7 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.2,
  }))

  let frame = 0
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    pieces.forEach((p) => {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.35 // gravity
      p.rotation += p.spin

      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.fillStyle = p.color
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
      ctx.restore()
    })

    frame++
    if (frame < 160) {
      requestAnimationFrame(animate)
    } else {
      canvas.remove()
    }
  }

  animate()
}
