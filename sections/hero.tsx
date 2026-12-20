"use client"

import { useCallback, useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"
import { NameSVG } from "@/components/ui/name-svg"
import { SpatialHashGrid } from "@/lib/spatial-grid"
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap, ScrollTrigger } from "@/lib/gsap"
import { useLoading } from "@/scripts/hooks/loading-context"

// ──────────────────────────────────────────────────────────────────────────────
// Hero — interactive particle canvas with O(N) SpatialHashGrid partitioning.
// Layout preserved intact; enhanced with GSAP layer-by-layer load choreography,
// subtle highlighter ribbon wipes, and ScrollTrigger depth + particle scatter.
// ──────────────────────────────────────────────────────────────────────────────

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const spawnBandRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const nameLayerRef = useRef<HTMLDivElement>(null)
  const photoLayerRef = useRef<HTMLDivElement>(null)
  const particleLayerRef = useRef<HTMLDivElement>(null)
  const shadowLayerRef = useRef<HTMLDivElement>(null)
  const accentWashRef = useRef<HTMLDivElement>(null)
  const accentLineRef = useRef<HTMLDivElement>(null)
  const cueRef = useRef<HTMLDivElement>(null)
  const cueArrowRef = useRef<HTMLSpanElement>(null)

  // Driven by GSAP ScrollTrigger scrub (0 at Hero top -> 1 as Hero leaves view)
  const scatterStateRef = useRef({ progress: 0 })

  const isVisible = useRef(false)
  const animationFrameId = useRef<number>(0)
  const { isLoading, isEntryComplete } = useLoading()

  const scrollToAbout = useCallback(() => {
    const aboutEl = document.getElementById("about")
    if (!aboutEl) return
    aboutEl.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    })
  }, [])

  // ── GSAP Layer-by-Layer Load Choreography ─────────────────────────────────
  useEffect(() => {
    registerGsap()
    const container = containerRef.current
    if (!container || isLoading) return

    if (prefersReducedMotion()) {
      gsap.set(
        [
          nameLayerRef.current,
          photoLayerRef.current,
          particleLayerRef.current,
          shadowLayerRef.current,
          accentWashRef.current,
          accentLineRef.current,
          cueRef.current,
        ].filter(Boolean),
        { clearProps: "clipPath,transform", opacity: 1 }
      )
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.12 })

      // Layer 1: subtle warm highlighter wash sweeps across the lower band
      if (accentWashRef.current) {
        tl.fromTo(
          accentWashRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.85, ease: GSAP_EASE.sweep },
          0
        )
      }

      // Layer 2: sharp orange editorial baseline rule follows directly behind
      if (accentLineRef.current) {
        tl.fromTo(
          accentLineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.72, ease: GSAP_EASE.editorial },
          0.14
        )
      }

      // Layer 3: NameSVG rises cleanly behind a vertical reveal mask
      if (nameLayerRef.current) {
        tl.fromTo(
          nameLayerRef.current,
          { y: 34, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.9,
            ease: GSAP_EASE.editorial,
          },
          0.18
        )
      }

      // Layer 4: Ground shadow blooms outward
      if (shadowLayerRef.current) {
        tl.fromTo(
          shadowLayerRef.current,
          { scaleX: 0.35, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.75, ease: GSAP_EASE.settle },
          0.32
        )
      }

      // Layer 5: Portrait image settles smoothly into depth plane
      if (photoLayerRef.current) {
        tl.fromTo(
          photoLayerRef.current,
          { y: 38, scale: 1.035, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.95,
            ease: GSAP_EASE.editorial,
          },
          0.26
        )
      }

      // Layer 6: Interactive particle field fades in cleanly without scaling the canvas box
      if (particleLayerRef.current) {
        tl.fromTo(
          particleLayerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: GSAP_EASE.settle },
          0.46
        )
      }
    }, container)

    return () => ctx.revert()
  }, [isLoading])

  // ── GSAP ScrollTrigger Layered Depth + Canvas Scatter Scrub ───────────────
  useEffect(() => {
    registerGsap()
    const container = containerRef.current
    if (!container || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })

      if (nameLayerRef.current) {
        scrubTl.to(
          nameLayerRef.current,
          { y: -88, scale: 0.95, opacity: 0.14, ease: "none" },
          0
        )
      }
      if (photoLayerRef.current) {
        scrubTl.to(
          photoLayerRef.current,
          { y: -24, ease: "none" },
          0
        )
      }
      // Scrub shared scalar read by the canvas loop so every circle scatters cleanly & reversibly
      scrubTl.to(
        scatterStateRef.current,
        { progress: 1, ease: "none" },
        0
      )
      if (shadowLayerRef.current) {
        scrubTl.to(
          shadowLayerRef.current,
          { scaleX: 0.82, opacity: 0.16, ease: "none" },
          0
        )
      }
      if (accentWashRef.current) {
        scrubTl.to(
          accentWashRef.current,
          { scaleX: 1.08, opacity: 0, ease: "none" },
          0
        )
      }
      if (accentLineRef.current) {
        scrubTl.to(
          accentLineRef.current,
          { opacity: 0, ease: "none" },
          0
        )
      }
      if (cueRef.current) {
        scrubTl.to(
          cueRef.current,
          { opacity: 0, y: 12, ease: "none" },
          0
        )
      }
    }, container)

    return () => ctx.revert()
  }, [])

  // ── Scroll Cue Entrance + Ambient Bounce (after entry completes) ──────────
  useEffect(() => {
    registerGsap()
    if (!isEntryComplete) return

    ScrollTrigger.refresh()

    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      if (cueRef.current) {
        gsap.fromTo(
          cueRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55, ease: GSAP_EASE.editorial }
        )
      }
      if (cueArrowRef.current) {
        gsap.to(cueArrowRef.current, {
          y: 4,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: GSAP_EASE.soft,
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [isEntryComplete])

  // ── Quadtree Particle Canvas with GSAP Scroll Scatter ─────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    const spawnBand = spawnBandRef.current
    const container = containerRef.current
    if (!canvas || !spawnBand || !container) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    let devicePixelRatio = 1
    let width = 0
    let height = 0
    let isMobileViewport = false
    let roamRadius = 22
    const bandBounds = { left: 0, top: 0, right: 0, bottom: 0 }
    const reduceMotion = prefersReducedMotion()

    const TRIANGLE_TEMPLATES: readonly [
      readonly [number, number],
      readonly [number, number],
      readonly [number, number],
    ][] = [
      // Equilateral (all 3 sides equal)
      [[0, -1], [0.866, 0.5], [-0.866, 0.5]],
      // Isosceles (two equal long legs, narrower base)
      [[0, -1.31], [0.58, 0.66], [-0.58, 0.66]],
      // Scalene (distinct 3-4-5 proportions)
      [[-0.4, -1.07], [-0.4, 0.53], [0.8, 0.53]],
    ]

    class Particle {
      id: number
      x: number
      y: number
      size: number
      baseSize: number
      originX: number
      originY: number
      baseX: number
      baseY: number
      vx: number
      vy: number
      angle: number
      rotSpeed: number
      density: number
      isActive: boolean
      isCircle: boolean
      isDark: boolean
      scatterX: number
      scatterY: number
      scatterBias: number
      alpha: number
      // Normalized template points (centroid at 0,0)
      t0x: number
      t0y: number
      t1x: number
      t1y: number
      t2x: number
      t2y: number
      // World-space corner / rim coordinates updated once per frame (zero allocations)
      wx0: number
      wy0: number
      wx1: number
      wy1: number
      wx2: number
      wy2: number

      constructor(
        id: number,
        originX: number,
        originY: number,
        x: number,
        y: number,
        scatterScale: number,
        sizeScale: number
      ) {
        this.id = id
        this.x = x
        this.y = y
        this.originX = originX
        this.originY = originY
        this.baseX = x
        this.baseY = y

        // ~20% circles, ~80% triangles across all 3 triangle types; ~30% dark accents
        this.isCircle = Math.random() < 0.2
        this.isDark = Math.random() < 0.3

        // Small size only for circles; weighted small/medium/large mix for triangles
        let rawSize: number
        if (this.isCircle) {
          rawSize = 2.2 + Math.random() * 2.0
        } else {
          const sizeRoll = Math.random()
          if (sizeRoll < 0.48) {
            rawSize = 3.0 + Math.random() * 2.5
          } else if (sizeRoll < 0.84) {
            rawSize = 6.5 + Math.random() * 4.0
          } else {
            rawSize = 12.5 + Math.random() * 5.0
          }
        }
        this.baseSize = rawSize * sizeScale
        this.size = this.baseSize
        this.density = Math.random() * 28 + 4
        this.isActive = false
        this.alpha = 1

        if (this.isCircle) {
          // 3 evenly spaced perimeter anchors on circle rim (radius ~0.76x baseSize)
          this.t0x = 0
          this.t0y = -0.76
          this.t1x = 0.658
          this.t1y = 0.38
          this.t2x = -0.658
          this.t2y = 0.38
        } else {
          const tpl =
            TRIANGLE_TEMPLATES[
              Math.floor(Math.random() * TRIANGLE_TEMPLATES.length)
            ]
          this.t0x = tpl[0][0]
          this.t0y = tpl[0][1]
          this.t1x = tpl[1][0]
          this.t1y = tpl[1][1]
          this.t2x = tpl[2][0]
          this.t2y = tpl[2][1]
        }

        this.angle = Math.random() * Math.PI * 2
        this.rotSpeed = (Math.random() - 0.5) * 0.011

        const driftAngle = Math.random() * Math.PI * 2
        const driftSpeed = (0.16 + Math.random() * 0.3) * sizeScale
        this.vx = Math.cos(driftAngle) * driftSpeed
        this.vy = Math.sin(driftAngle) * driftSpeed

        // Unique random flight direction with an upward drift matching NameSVG's upward scroll travel
        const flightAngle = Math.random() * Math.PI * 2
        const distance = (140 + Math.random() * 280) * scatterScale
        this.scatterX = Math.cos(flightAngle) * distance
        this.scatterY =
          Math.sin(flightAngle) * distance -
          (60 + Math.random() * 140) * scatterScale
        this.scatterBias = 0.7 + Math.random() * 0.65

        this.wx0 = x
        this.wy0 = y
        this.wx1 = x
        this.wy1 = y
        this.wx2 = x
        this.wy2 = y
      }

      update(repellers: { x: number; y: number }[], scatterProgress: number) {
        // Gentle local random movement strictly confined to this particle's cell (prevents clustering)
        let driftDeltaX = 0
        let driftDeltaY = 0
        if (!reduceMotion) {
          const prevBaseX = this.baseX
          const prevBaseY = this.baseY
          const maxSpeedSq = isMobileViewport ? 0.12 : 0.2
          const speedSq = this.vx * this.vx + this.vy * this.vy
          if (speedSq > maxSpeedSq) {
            const scale = Math.sqrt(maxSpeedSq / speedSq)
            this.vx *= scale
            this.vy *= scale
          }
          this.baseX += this.vx
          this.baseY += this.vy
          this.angle += this.rotSpeed

          const pad = this.baseSize + 2
          const bandMinX = Math.min(bandBounds.left + pad, (bandBounds.left + bandBounds.right) * 0.5)
          const bandMaxX = Math.max(bandBounds.right - pad, (bandBounds.left + bandBounds.right) * 0.5)
          const bandMinY = Math.min(bandBounds.top + pad, (bandBounds.top + bandBounds.bottom) * 0.5)
          const bandMaxY = Math.max(bandBounds.bottom - pad, (bandBounds.top + bandBounds.bottom) * 0.5)

          const minX = Math.max(bandMinX, this.originX - roamRadius)
          const maxX = Math.min(bandMaxX, this.originX + roamRadius)
          const minY = Math.max(bandMinY, this.originY - roamRadius)
          const maxY = Math.min(bandMaxY, this.originY + roamRadius)

          if (this.baseX <= minX) {
            this.baseX = minX
            this.vx = Math.abs(this.vx)
          } else if (this.baseX >= maxX) {
            this.baseX = maxX
            this.vx = -Math.abs(this.vx)
          }

          if (this.baseY <= minY) {
            this.baseY = minY
            this.vy = Math.abs(this.vy)
          } else if (this.baseY >= maxY) {
            this.baseY = maxY
            this.vy = -Math.abs(this.vy)
          }

          driftDeltaX = this.baseX - prevBaseX
          driftDeltaY = this.baseY - prevBaseY
        }

        const clampedScatter = Math.min(1, scatterProgress * this.scatterBias)
        const homeX = this.baseX + this.scatterX * clampedScatter
        const homeY = this.baseY + this.scatterY * clampedScatter

        // Smooth fade and gentle shrink as particles disperse far away
        this.alpha = Math.max(0, 1 - clampedScatter * 0.92)
        this.size = this.baseSize * (1 - clampedScatter * 0.35)

        let closestPt: { x: number; y: number } | null = null
        let minDist = isMobileViewport ? 85 : 105

        // Normal mouse hover repulsion stays active at rest and resumes once returned
        if (scatterProgress < 0.15) {
          const maxDistSq = minDist * minDist
          for (let i = 0; i < repellers.length; i++) {
            const pt = repellers[i]
            const dx = pt.x - this.x
            const dy = pt.y - this.y
            const distSq = dx * dx + dy * dy

            if (distSq < maxDistSq) {
              const dist = Math.sqrt(distSq)
              if (dist < minDist) {
                minDist = dist
                closestPt = pt
              }
            }
          }
        }

        if (closestPt && minDist > 0.01) {
          const dx = closestPt.x - this.x
          const dy = closestPt.y - this.y
          const force = (105 - minDist) / 105
          const directionX = (dx / minDist) * force * this.density
          const directionY = (dy / minDist) * force * this.density
          this.x -= directionX
          this.y -= directionY
          this.isActive = true
        } else {
          // Track ambient drift directly so steady motion does not stay falsely orange
          this.x += driftDeltaX
          this.y += driftDeltaY

          const dx = this.x - homeX
          const dy = this.y - homeY
          const damping = scatterProgress > 0.01 ? 8 : 10

          if (Math.abs(dx) > 0.05) {
            this.x -= dx / damping
          } else {
            this.x = homeX
          }

          if (Math.abs(dy) > 0.05) {
            this.y -= dy / damping
          } else {
            this.y = homeY
          }

          this.isActive =
            scatterProgress > 0.02 || Math.abs(dx) > 2.0 || Math.abs(dy) > 2.0
        }

        // Cache world-space corner/rim positions for both draw() and vertex mesh lines
        const s = this.size
        const cos = Math.cos(this.angle)
        const sin = Math.sin(this.angle)
        this.wx0 = this.x + (this.t0x * cos - this.t0y * sin) * s
        this.wy0 = this.y + (this.t0x * sin + this.t0y * cos) * s
        this.wx1 = this.x + (this.t1x * cos - this.t1y * sin) * s
        this.wy1 = this.y + (this.t1x * sin + this.t1y * cos) * s
        this.wx2 = this.x + (this.t2x * cos - this.t2y * sin) * s
        this.wy2 = this.y + (this.t2x * sin + this.t2y * cos) * s
      }

      tracePath(targetCtx: CanvasRenderingContext2D) {
        if (this.isCircle) {
          const r = this.size * 0.76
          targetCtx.moveTo(this.x + r, this.y)
          targetCtx.arc(this.x, this.y, r, 0, Math.PI * 2)
        } else {
          targetCtx.moveTo(this.wx0, this.wy0)
          targetCtx.lineTo(this.wx1, this.wy1)
          targetCtx.lineTo(this.wx2, this.wy2)
          targetCtx.closePath()
        }
      }

      draw(targetCtx: CanvasRenderingContext2D) {
        if (this.alpha <= 0.02) return

        targetCtx.beginPath()
        this.tracePath(targetCtx)

        if (this.isDark) {
          targetCtx.strokeStyle = `rgba(18, 18, 18, ${0.92 * this.alpha})`
          targetCtx.lineWidth = this.baseSize > 9 ? 1.15 : 0.9
        } else {
          targetCtx.strokeStyle = `rgba(105, 105, 105, ${0.65 * this.alpha})`
          targetCtx.lineWidth = this.baseSize > 9 ? 0.65 : 0.5
        }
        targetCtx.stroke()
      }
    }

    const particlesArray: Particle[] = []
    const spatialGrid = new SpatialHashGrid()
    const neighborBuf = new Int32Array(256)
    let rectDirty = true
    let canvasLeft = 0
    let canvasTop = 0

    const syncCanvasRect = () => {
      const rect = canvas.getBoundingClientRect()
      canvasLeft = rect.left
      canvasTop = rect.top
      rectDirty = false
    }

    const init = () => {
      particlesArray.length = 0
      const canvasRect = canvas.getBoundingClientRect()
      const bandRect = spawnBand.getBoundingClientRect()
      if (!canvasRect.width || !bandRect.width) return

      canvasLeft = canvasRect.left
      canvasTop = canvasRect.top
      rectDirty = false

      const bandLeft = bandRect.left - canvasRect.left
      const bandTop = bandRect.top - canvasRect.top
      const bandWidth = bandRect.width
      const bandHeight = bandRect.height

      bandBounds.left = bandLeft
      bandBounds.top = bandTop
      bandBounds.right = bandLeft + bandWidth
      bandBounds.bottom = bandTop + bandHeight

      isMobileViewport = window.innerWidth < 768
      const currentGridSize = isMobileViewport ? 32 : 50
      roamRadius = currentGridSize * 0.44
      const scatterScale = isMobileViewport ? 0.65 : 1
      const sizeScale = isMobileViewport ? 0.72 : 1

      const numX = Math.max(1, Math.floor(bandWidth / currentGridSize))
      const numY = Math.max(1, Math.floor(bandHeight / currentGridSize))
      // Symmetrically center grid inside the band so margins match on both sides
      const startX = bandLeft + (bandWidth - (numX - 1) * currentGridSize) * 0.5
      const startY = bandTop + (bandHeight - (numY - 1) * currentGridSize) * 0.5

      let idCounter = 0
      for (let y = 0; y < numY; y++) {
        for (let x = 0; x < numX; x++) {
          const originX = startX + x * currentGridSize
          const originY = startY + y * currentGridSize
          const jitterX = (Math.random() - 0.5) * roamRadius
          const jitterY = (Math.random() - 0.5) * roamRadius
          particlesArray.push(
            new Particle(
              idCounter++,
              originX,
              originY,
              originX + jitterX,
              originY + jitterY,
              scatterScale,
              sizeScale
            )
          )
        }
      }

      const cellSize = isMobileViewport ? 48 : 68
      spatialGrid.configure(width, height, cellSize, particlesArray.length)
    }

    const setCanvasDimensions = () => {
      const nextWidth = canvas.clientWidth
      const nextHeight = canvas.clientHeight
      if (!nextWidth || !nextHeight) return
      if (
        Math.abs(nextWidth - width) < 2 &&
        Math.abs(nextHeight - height) < 2 &&
        particlesArray.length > 0
      ) {
        rectDirty = true
        return
      }
      // Cap DPR at 2 so 3x Retina mobile screens don't allocate huge off-screen textures
      devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = nextWidth
      height = nextHeight
      canvas.width = width * devicePixelRatio
      canvas.height = height * devicePixelRatio
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(devicePixelRatio, devicePixelRatio)
      init()
    }

    setCanvasDimensions()

    const resizeObserver = new ResizeObserver(() => {
      setCanvasDimensions()
    })
    resizeObserver.observe(canvas)
    resizeObserver.observe(spawnBand)

    let mouseX = -1000
    let mouseY = -1000
    let targetX = -1000
    let targetY = -1000

    const markRectDirty = () => {
      rectDirty = true
    }

    const mouseMoveHandler = (e: MouseEvent) => {
      if (rectDirty) syncCanvasRect()
      targetX = e.clientX - canvasLeft
      targetY = e.clientY - canvasTop
    }

    window.addEventListener("mousemove", mouseMoveHandler, { passive: true })
    window.addEventListener("scroll", markRectDirty, { passive: true })

    const interactionPoints: { x: number; y: number }[] = []
    let isDestroyed = false
    let isRunning = false

    const stopLoop = () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
        animationFrameId.current = 0
      }
      isRunning = false
    }

    const animate = () => {
      if (isDestroyed || !isVisible.current || document.hidden) {
        isRunning = false
        animationFrameId.current = 0
        return
      }

      ctx.clearRect(0, 0, width, height)

      mouseX += (targetX - mouseX) * 0.1
      mouseY += (targetY - mouseY) * 0.1

      const scatterProgress = scatterStateRef.current.progress

      interactionPoints.length = 0
      if (mouseX > -500 && scatterProgress < 0.15) {
        interactionPoints.push({ x: mouseX, y: mouseY })
      }

      const len = particlesArray.length
      spatialGrid.clear()

      for (let i = 0; i < len; i++) {
        const p = particlesArray[i]
        p.update(interactionPoints, scatterProgress)
        spatialGrid.insert(i, p.x, p.y)
      }

      // At rest, batch all light shapes into 1 draw call and all dark shapes into 1 draw call
      if (scatterProgress <= 0.01) {
        ctx.beginPath()
        for (let i = 0; i < len; i++) {
          const p = particlesArray[i]
          if (!p.isDark) p.tracePath(ctx)
        }
        ctx.strokeStyle = "rgba(105, 105, 105, 0.65)"
        ctx.lineWidth = 0.55
        ctx.stroke()

        ctx.beginPath()
        for (let i = 0; i < len; i++) {
          const p = particlesArray[i]
          if (p.isDark) p.tracePath(ctx)
        }
        ctx.strokeStyle = "rgba(18, 18, 18, 0.92)"
        ctx.lineWidth = 0.95
        ctx.stroke()
      } else {
        for (let i = 0; i < len; i++) {
          particlesArray[i].draw(ctx)
        }
      }

      const maxVtxDist = isMobileViewport ? 38 : 56
      const maxVtxDistSq = maxVtxDist * maxVtxDist
      const closeGlowDist = isMobileViewport ? 5 : 7
      const minCenterSep = isMobileViewport ? 18 : 26
      const minCenterSepSq = minCenterSep * minCenterSep

      for (let i = 0; i < len; i++) {
        const p = particlesArray[i]
        if (p.alpha <= 0.02) continue

        const nCount = spatialGrid.queryNeighbors(p.x, p.y, neighborBuf)

        for (let j = 0; j < nCount; j++) {
          const n = particlesArray[neighborBuf[j]]
          // Draw each pair once and only for visible particles
          if (n.id <= p.id || n.alpha <= 0.02) continue

          // Soft anti-clumping push at rest so adjacent shapes remain evenly spaced
          if (!reduceMotion && scatterProgress < 0.05) {
            const cdx = p.baseX - n.baseX
            const cdy = p.baseY - n.baseY
            const cDistSq = cdx * cdx + cdy * cdy
            if (cDistSq > 0.01 && cDistSq < minCenterSepSq) {
              const push = 0.08 / Math.sqrt(cDistSq)
              p.vx += cdx * push * 0.15
              p.vy += cdy * push * 0.15
              n.vx -= cdx * push * 0.15
              n.vy -= cdy * push * 0.15
            }
          }

          // Find closest facing corner pair across the 3x3 vertices (zero allocations)
          let bestDistSq = maxVtxDistSq
          let ax = 0
          let ay = 0
          let bx = 0
          let by = 0

          let dx = p.wx0 - n.wx0
          let dy = p.wy0 - n.wy0
          let dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx0; ay = p.wy0; bx = n.wx0; by = n.wy0 }
          dx = p.wx0 - n.wx1; dy = p.wy0 - n.wy1; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx0; ay = p.wy0; bx = n.wx1; by = n.wy1 }
          dx = p.wx0 - n.wx2; dy = p.wy0 - n.wy2; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx0; ay = p.wy0; bx = n.wx2; by = n.wy2 }

          dx = p.wx1 - n.wx0; dy = p.wy1 - n.wy0; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx1; ay = p.wy1; bx = n.wx0; by = n.wy0 }
          dx = p.wx1 - n.wx1; dy = p.wy1 - n.wy1; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx1; ay = p.wy1; bx = n.wx1; by = n.wy1 }
          dx = p.wx1 - n.wx2; dy = p.wy1 - n.wy2; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx1; ay = p.wy1; bx = n.wx2; by = n.wy2 }

          dx = p.wx2 - n.wx0; dy = p.wy2 - n.wy0; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx2; ay = p.wy2; bx = n.wx0; by = n.wy0 }
          dx = p.wx2 - n.wx1; dy = p.wy2 - n.wy1; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx2; ay = p.wy2; bx = n.wx1; by = n.wy1 }
          dx = p.wx2 - n.wx2; dy = p.wy2 - n.wy2; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = p.wx2; ay = p.wy2; bx = n.wx2; by = n.wy2 }

          if (bestDistSq < maxVtxDistSq) {
            const vtxDist = Math.sqrt(bestDistSq)
            const closeness = 1 - vtxDist / maxVtxDist
            const edgeAlpha = Math.min(p.alpha, n.alpha)
            const isOrange = p.isActive || n.isActive || vtxDist < closeGlowDist

            ctx.beginPath()
            ctx.strokeStyle = isOrange
              ? `rgba(251, 156, 40, ${(0.25 + closeness * 0.6) * edgeAlpha})`
              : `rgba(0, 0, 0, ${closeness * 0.28 * edgeAlpha})`
            ctx.lineWidth = isOrange ? 0.65 : 0.4
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.stroke()
          }
        }
      }

      if (!isDestroyed && isVisible.current && !document.hidden) {
        animationFrameId.current = requestAnimationFrame(animate)
      } else {
        isRunning = false
        animationFrameId.current = 0
      }
    }

    const startLoop = () => {
      if (isDestroyed || isRunning || !isVisible.current || document.hidden) return
      isRunning = true
      animationFrameId.current = requestAnimationFrame(animate)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else {
        startLoop()
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange)

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible.current = entries[0].isIntersecting
        if (isVisible.current) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.01 }
    )

    observer.observe(container)

    return () => {
      isDestroyed = true
      stopLoop()
      resizeObserver.disconnect()
      window.removeEventListener("mousemove", mouseMoveHandler)
      window.removeEventListener("scroll", markRectDirty)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      observer.unobserve(container)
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
          {/* ── Subtle layered highlighter sweep behind hero baseline ── */}
          <div
            ref={accentWashRef}
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute left-[-6%] right-[-6%] bottom-[12%] h-[18%] origin-left"
            style={{
              zIndex: 0,
              background:
                "linear-gradient(90deg, rgba(251, 156, 40, 0.08) 0%, rgba(251, 204, 64, 0.06) 58%, rgba(251, 156, 40, 0) 100%)",
              transform: "scaleX(0)",
            }}
          />

          {/* ── Original particle band reference (defines exact initial spawn rect) ── */}
          <div
            ref={spawnBandRef}
            aria-hidden="true"
            className="absolute pointer-events-none w-[120px] md:w-[160%] h-[200vw] md:h-[clamp(120px,15vw,220px)] top-[70%] md:top-[68%] left-[60%] md:left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ zIndex: 1 }}
          />

          {/* ── Expanded unclipped canvas so circles can scatter across the full Hero viewport ── */}
          <div
            ref={particleLayerRef}
            className="absolute pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] md:w-[170%] h-[210%] md:h-[220%]"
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
            <div
              ref={nameLayerRef}
              className="w-[80%] md:w-full flex items-center justify-center will-change-transform"
            >
              <NameSVG className="w-full" />
            </div>
          </div>

          {/* Ground shadow */}
          <div
            ref={shadowLayerRef}
            className="absolute translate-y-[80px] md:translate-y-0 will-change-transform"
            style={{
              bottom: "2%",
              left: "5%",
              width: "90%",
              height: "50px",
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)",
              filter: "blur(12px)",
              zIndex: 2,
            }}
          />

          {/* ── Person photo ── */}
          <div
            ref={photoLayerRef}
            className="relative w-full will-change-transform"
            style={{ zIndex: 3 }}
          >
            <Image
              src="/heroshauryaimage.png"
              alt="Shaurya Tiwari"
              width={1536}
              height={1024}
              className="object-contain relative w-full h-auto translate-y-[80px] md:translate-y-0 scale-[1.08] md:scale-100 origin-bottom"
              priority
            />
          </div>
        </div>
      </div>

      {/* ── Crisp baseline editorial rule animated via GSAP ── */}
      <div
        ref={accentLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#FB9C28]/45 origin-left z-10"
        style={{ transform: "scaleX(0)" }}
      />

      {/* ── Subtle bottom scroll cue (fades immediately on scroll) ── */}
      {isEntryComplete && (
        <div
          ref={cueRef}
          className="absolute bottom-5 md:bottom-7 left-1/2 -translate-x-1/2 z-20 will-change-transform"
        >
          <button
            type="button"
            onClick={scrollToAbout}
            aria-label="Scroll to about section"
            className="group inline-flex flex-col items-center gap-1.5 px-3 py-1 font-code text-[10px] uppercase tracking-[0.25em] text-black/45 transition-colors duration-200 hover:text-black focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-4 motion-reduce:transition-none"
          >
            <span>Scroll</span>
            <span
              ref={cueArrowRef}
              aria-hidden="true"
              className="inline-flex text-[#FB9C28]"
            >
              <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
            </span>
          </button>
        </div>
      )}
    </div>
  )
}
