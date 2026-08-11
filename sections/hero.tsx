"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { NameSVG } from "@/components/ui/name-svg"
import { Quadtree } from "@/lib/quadtree"

// ──────────────────────────────────────────────────────────────────────────────
// Hero — interactive particle canvas with Quadtree spatial partitioning.
// The Quadtree is imported from lib/quadtree.ts (was previously inlined here).
// ──────────────────────────────────────────────────────────────────────────────

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isVisible = useRef(false)
  const animationFrameId = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    let devicePixelRatio: number
    let width: number
    let height: number

    const setCanvasDimensions = () => {
      devicePixelRatio = window.devicePixelRatio || 1
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * devicePixelRatio
      canvas.height = height * devicePixelRatio
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(devicePixelRatio, devicePixelRatio)
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    let mouseX = -1000
    let mouseY = -1000
    let targetX = -1000
    let targetY = -1000

    const mouseMoveHandler = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      targetX = e.clientX - rect.left
      targetY = e.clientY - rect.top
    }

    window.addEventListener("mousemove", mouseMoveHandler)

    class Particle {
      x: number
      y: number
      size: number
      baseX: number
      baseY: number
      density: number
      color: string
      isMoving: boolean

      constructor(x: number, y: number) {
        this.x = x
        this.y = y
        this.baseX = x
        this.baseY = y
        this.size = Math.random() * 2.5 + 1.5
        this.density = Math.random() * 30 + 1
        this.isMoving = false
        this.color = "#555555"
      }

      update(repellers: { x: number; y: number }[]) {
        let closestPt: { x: number; y: number } | null = null
        let minDist = 100

        for (let i = 0; i < repellers.length; i++) {
          const pt = repellers[i]
          const dx = pt.x - this.x
          const dy = pt.y - this.y
          const distSq = dx * dx + dy * dy

          if (distSq < 10000) {
            const dist = Math.sqrt(distSq)
            if (dist < minDist) {
              minDist = dist
              closestPt = pt
            }
          }
        }

        if (closestPt) {
          const dx = closestPt.x - this.x
          const dy = closestPt.y - this.y
          const force = (100 - minDist) / 100
          const directionX = (dx / minDist) * force * this.density
          const directionY = (dy / minDist) * force * this.density
          this.x -= directionX
          this.y -= directionY
          this.isMoving = true
        } else {
          const dx = this.x - this.baseX
          const dy = this.y - this.baseY

          if (Math.abs(dx) > 0.01) {
            this.x -= dx / 10
            this.isMoving = true
          } else {
            this.x = this.baseX
          }

          if (Math.abs(dy) > 0.01) {
            this.y -= dy / 10
            this.isMoving = true
          } else {
            this.y = this.baseY
          }

          if (Math.abs(dx) <= 0.01 && Math.abs(dy) <= 0.01) {
            this.isMoving = false
          }
        }
      }

      draw(targetCtx: CanvasRenderingContext2D) {
        targetCtx.strokeStyle = this.color
        targetCtx.lineWidth = 0.5
        targetCtx.beginPath()
        targetCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        targetCtx.stroke()
      }
    }

    const particlesArray: Particle[] = []

    const init = () => {
      particlesArray.length = 0
      const canvasWidth = canvas.width / devicePixelRatio
      const canvasHeight = canvas.height / devicePixelRatio
      const isSmall = window.innerWidth < 768
      const currentGridSize = isSmall ? 20 : 38

      const numX = Math.floor(canvasWidth / currentGridSize)
      const numY = Math.floor(canvasHeight / currentGridSize)

      for (let y = 0; y < numY; y++) {
        for (let x = 0; x < numX; x++) {
          const posX = x * currentGridSize + currentGridSize / 2
          const posY = y * currentGridSize + currentGridSize / 2
          particlesArray.push(new Particle(posX, posY))
        }
      }
    }

    init()

    const interactionPoints: { x: number; y: number }[] = []

    const animate = () => {
      // ── Skip rendering when tab is hidden (saves CPU/battery).
      // IntersectionObserver handles scroll-away; this handles tab switching.
      if (!isVisible.current || !ctx || document.hidden) {
        animationFrameId.current = requestAnimationFrame(animate)
        return
      }

      ctx.clearRect(0, 0, width, height)

      mouseX += (targetX - mouseX) * 0.1
      mouseY += (targetY - mouseY) * 0.1

      interactionPoints.length = 0
      if (mouseX > -500) {
        interactionPoints.push({ x: mouseX, y: mouseY })
      }

      const boundary = { x: 0, y: 0, w: width, h: height }
      const quadtree = new Quadtree(boundary, 4)

      for (let i = 0; i < particlesArray.length; i++) {
        const p = particlesArray[i]
        quadtree.insert(p)
      }

      for (let i = 0; i < particlesArray.length; i++) {
        const p = particlesArray[i]
        p.update(interactionPoints)
        p.draw(ctx)

        const neighbours: Particle[] = []
        quadtree.queryRange({ x: p.x - 35, y: p.y - 35, w: 70, h: 70 }, neighbours)

        for (let j = 0; j < neighbours.length; j++) {
          const n = neighbours[j]
          if (p === n) continue
          const dx = p.x - n.x
          const dy = p.y - n.y
          const distSq = dx * dx + dy * dy

          if (distSq < 1225) {
            const distance = Math.sqrt(distSq)
            ctx.beginPath()
            ctx.strokeStyle =
              p.isMoving || n.isMoving
                ? "rgba(251, 156, 40, 0.8)" // signature orange on hover
                : `rgba(0, 0, 0, ${0.2 - distance / 120})`
            ctx.lineWidth = 0.3
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(n.x, n.y)
            ctx.stroke()
          }
        }
      }

      animationFrameId.current = requestAnimationFrame(animate)
    }

    // ── Pause on tab switch, resume on return (production-grade battery saving)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId.current)
      } else {
        // Restart the loop when user comes back to the tab
        animate()
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange)

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible.current = entries[0].isIntersecting
      },
      { threshold: 0.1 }
    )

    if (container) observer.observe(container)

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasDimensions)
      window.removeEventListener("mousemove", mouseMoveHandler)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      cancelAnimationFrame(animationFrameId.current)
      if (container) observer.unobserve(container)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-white min-h-[100svh] md:min-h-screen"
    >
      {/* ── Outer wrapper: right-aligned on mobile, centered on desktop ── */}
      <div
        className="relative flex flex-col items-end md:items-center justify-start md:justify-center pt-20 md:pt-0"
        style={{ minHeight: "100svh", width: "100%", overflow: "hidden" }}
      >
        {/* ── Image box ── */}
        <div
          className="relative flex justify-center
            w-[195vw] translate-x-[30%]
            md:w-[75vw] md:translate-x-0 md:mx-auto
            max-w-[1100px]"
          style={{ overflow: "visible" }}
        >
          {/* ── Particle canvas ── */}
          <div
            className="absolute pointer-events-none w-[120px] md:w-[160%] h-[200vw] md:h-[clamp(120px,15vw,220px)] top-[70%] md:top-[68%] left-[60%] md:left-1/2 -translate-x-1/2 -translate-y-1/2 origin-center"
            style={{ zIndex: 1 }}
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full"
              style={{ display: "block" }}
              aria-label="Interactive particle field animation"
              role="img"
            />
          </div>

          {/* ── SVG name ── */}
          <div
            className="absolute inset-0 pointer-events-none select-none flex items-center justify-center translate-x-[4%] -translate-y-[2%] md:translate-x-0 md:translate-y-0 rotate-90 md:rotate-0 origin-center"
            style={{ zIndex: 0, overflow: "visible" }}
          >
            <NameSVG className="w-[80%] md:w-full" />
          </div>

          {/* Ground shadow */}
          <div
            className="absolute translate-y-[80px] md:translate-y-0"
            style={{
              bottom: "2%",
              left: "5%",
              width: "90%",
              height: "50px",
              background: "radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)",
              filter: "blur(12px)",
              zIndex: 2,
            }}
          />

          {/* ── Person photo ── */}
          <Image
            src="/heroshauryaimage.png"
            alt="Shaurya Tiwari"
            width={1536}
            height={1024}
            className="object-contain relative w-full h-auto translate-y-[80px] md:translate-y-0 scale-[1.08] md:scale-100 origin-bottom"
            style={{ zIndex: 3 }}
            priority
          />
        </div>
      </div>
    </div>
  )
}
