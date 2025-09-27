import React, { useEffect, useRef } from 'react'

const CreativeBackground = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationFrameId

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const shapes = []
    const shapeCount = 15

    class FloatingShape {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 60 + 20
        this.speedX = (Math.random() - 0.5) * 0.5
        this.speedY = (Math.random() - 0.5) * 0.5
        this.rotation = 0
        this.rotationSpeed = (Math.random() - 0.5) * 0.02
        this.opacity = Math.random() * 0.1 + 0.05
        this.type = Math.floor(Math.random() * 3) // 0: circle, 1: triangle, 2: square
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.rotation += this.rotationSpeed

        if (this.x < -this.size) this.x = canvas.width + this.size
        if (this.x > canvas.width + this.size) this.x = -this.size
        if (this.y < -this.size) this.y = canvas.height + this.size
        if (this.y > canvas.height + this.size) this.y = -this.size
      }

      draw() {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.globalAlpha = this.opacity

        const isDark = document.documentElement.classList.contains('dark')
        const color = isDark ? '34, 197, 94' : '22, 163, 74'

        if (this.type === 0) {
          // Circle
          ctx.beginPath()
          ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${color}, 0.1)`
          ctx.fill()
          ctx.strokeStyle = `rgba(${color}, 0.2)`
          ctx.lineWidth = 2
          ctx.stroke()
        } else if (this.type === 1) {
          // Triangle
          ctx.beginPath()
          ctx.moveTo(0, -this.size / 2)
          ctx.lineTo(-this.size / 2, this.size / 2)
          ctx.lineTo(this.size / 2, this.size / 2)
          ctx.closePath()
          ctx.fillStyle = `rgba(${color}, 0.1)`
          ctx.fill()
          ctx.strokeStyle = `rgba(${color}, 0.2)`
          ctx.lineWidth = 2
          ctx.stroke()
        } else {
          // Square
          ctx.fillStyle = `rgba(${color}, 0.1)`
          ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size)
          ctx.strokeStyle = `rgba(${color}, 0.2)`
          ctx.lineWidth = 2
          ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size)
        }

        ctx.restore()
      }
    }

    const init = () => {
      shapes.length = 0
      for (let i = 0; i < shapeCount; i++) {
        shapes.push(new FloatingShape())
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      shapes.forEach(shape => {
        shape.update()
        shape.draw()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    resizeCanvas()
    init()
    animate()

    window.addEventListener('resize', resizeCanvas)

    // Reinitialize on theme change
    const observer = new MutationObserver(() => {
      init()
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
      observer.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  )
}

export default CreativeBackground