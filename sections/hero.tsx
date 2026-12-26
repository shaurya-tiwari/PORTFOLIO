"use client"

import { useEffect, useRef, type MutableRefObject } from "react"
import Image from "next/image"
import { NameSVG } from "@/components/ui/name-svg"
import { SpatialHashGrid } from "@/lib/spatial-grid"
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap, ScrollTrigger } from "@/lib/gsap"
import { useLoading } from "@/scripts/hooks/loading-context"

// ──────────────────────────────────────────────────────────────────────────────
// Hero — interactive particle canvas with O(N) SpatialHashGrid partitioning.
// Layout preserved intact; blends smoothly into #about warm paper canvas.
// ──────────────────────────────────────────────────────────────────────────────

export function Hero({
  externalScatterRef,
}: {
  externalScatterRef?: MutableRefObject<{ progress: number } | null>
} = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const spawnBandRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const nameLayerRef = useRef<HTMLDivElement>(null)
  const nameGyroRef = useRef<HTMLDivElement>(null)
  const photoLayerRef = useRef<HTMLDivElement>(null)
  const photoGyroRef = useRef<HTMLDivElement>(null)
  const particleLayerRef = useRef<HTMLDivElement>(null)
  const shadowLayerRef = useRef<HTMLDivElement>(null)

  // Driven by GSAP ScrollTrigger scrub (0 at Hero top -> 1 as Hero leaves view)
  const scatterStateRef = useRef({ progress: 0 })

  const isVisible = useRef(false)
  const animationFrameId = useRef<number>(0)
  const { isLoading, isEntryComplete } = useLoading()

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
        ].filter(Boolean),
        { clearProps: "clipPath,transform", opacity: 1 }
      )
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.12 })

      // Layer 1: NameSVG rises cleanly behind a vertical reveal mask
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
          0.1
        )
      }

      // Layer 2: Ground shadow blooms outward
      if (shadowLayerRef.current) {
        tl.fromTo(
          shadowLayerRef.current,
          { scaleX: 0.35, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.75, ease: GSAP_EASE.settle },
          0.24
        )
      }

      // Layer 3: Portrait image settles smoothly into depth plane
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
          0.18
        )
      }

      // Layer 4: Interactive particle field fades in cleanly without scaling the canvas box
      if (particleLayerRef.current) {
        tl.fromTo(
          particleLayerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: GSAP_EASE.settle },
          0.38
        )
      }
    }, container)

    return () => ctx.revert()
  }, [isLoading])

  // ── GSAP ScrollTrigger Layered Depth + Canvas Scatter Scrub (Mobile / vertical mode only) ──
  useEffect(() => {
    registerGsap()
    const container = containerRef.current
    if (!container || prefersReducedMotion()) return

    const mm = gsap.matchMedia()
    mm.add("(max-width: 1023px)", () => {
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
      // Scrub shared scalar read by the canvas loop so every particle scatters cleanly & reversibly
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
    })

    return () => mm.revert()
  }, [])

  // ── Refresh ScrollTrigger once preloader finishes ─────────────────────────
  useEffect(() => {
    if (!isEntryComplete) return
    registerGsap()
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(rafId)
  }, [isEntryComplete])

  // ── Cache-Aligned SoA + Closed-Form Mathematical Particle Engine ─────────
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
    const bandBounds = { left: 0, top: 0, right: 0, bottom: 0 }
    const containerBounds = { left: 0, top: 0, right: 0, bottom: 0 }
    const reduceMotion = prefersReducedMotion()

    // Exact equilateral symmetry constants: cos(120°) = -0.5, sin(120°) = sqrt(3)/2
    const SQRT3_HALF = 0.8660254
    const MAX_PARTICLES = 160
    const MAX_BUCKET_EDGES = 384

    // Bitflags stored packed in Uint8Array (0 heap objects)
    const FLAG_CIRCLE = 1
    const FLAG_WHEEL = 2
    const FLAG_CROSSER = 4
    const FLAG_ACTIVE = 8

    // Contrast tiers: Dark (70% high) with low Light (16%) & Darker (14%)
    const LAYER_STYLES = [
      { rgb: "155, 155, 155", alpha: 0.44, width: 0.45 },
      { rgb: "68, 68, 68", alpha: 0.78, width: 0.68 },
      { rgb: "10, 10, 10", alpha: 0.96, width: 1.05 },
    ] as const

    // Quantized GPU batch styles for connecting lines (4 dark levels + 2 orange levels)
    const EDGE_STYLES = [
      { stroke: "rgba(28, 28, 28, 0.11)", width: 0.45 },
      { stroke: "rgba(28, 28, 28, 0.21)", width: 0.45 },
      { stroke: "rgba(28, 28, 28, 0.30)", width: 0.45 },
      { stroke: "rgba(28, 28, 28, 0.39)", width: 0.45 },
      { stroke: "rgba(251, 156, 40, 0.38)", width: 0.62 },
      { stroke: "rgba(251, 156, 40, 0.74)", width: 0.62 },
    ] as const

    // Precomputed log damping constants for exact frame-rate invariance across 60Hz-120Hz displays
    const LN_FOLLOW_RETURN = Math.log(1 - 0.09)
    const LN_FOLLOW_SCATTER = Math.log(1 - 0.14)
    const LN_FOLLOW_DESKTOP = Math.log(1 - 0.2)
    const LN_FOLLOW_MOBILE = Math.log(1 - 0.28)
    const LN_PTR_MOUSE = Math.log(1 - 0.24)
    const LN_PTR_TOUCH = Math.log(1 - 0.38)

    // Structure-of-Arrays (SoA) contiguous typed memory (~16 KB total, fits L1 cache)
    const pX = new Float32Array(MAX_PARTICLES)
    const pY = new Float32Array(MAX_PARTICLES)
    const pBaseX = new Float32Array(MAX_PARTICLES)
    const pBaseY = new Float32Array(MAX_PARTICLES)
    const pVx = new Float32Array(MAX_PARTICLES)
    const pVy = new Float32Array(MAX_PARTICLES)
    const pInvTargetSpeedSq = new Float32Array(MAX_PARTICLES)
    // Normalized S^1 harmonic oscillator (c, s) + unitary rotation step (sc, ss) -> zero trig/frame
    const pOscC = new Float32Array(MAX_PARTICLES)
    const pOscS = new Float32Array(MAX_PARTICLES)
    const pOscStepC = new Float32Array(MAX_PARTICLES)
    const pOscStepS = new Float32Array(MAX_PARTICLES)
    const pAngle = new Float32Array(MAX_PARTICLES)
    const pRotSpeed = new Float32Array(MAX_PARTICLES)
    const pBaseSize = new Float32Array(MAX_PARTICLES)
    const pSize = new Float32Array(MAX_PARTICLES)
    const pAlpha = new Float32Array(MAX_PARTICLES)
    const pDensity = new Float32Array(MAX_PARTICLES)
    const pScatterX = new Float32Array(MAX_PARTICLES)
    const pScatterY = new Float32Array(MAX_PARTICLES)
    const pScatterBias = new Float32Array(MAX_PARTICLES)
    const pWx0 = new Float32Array(MAX_PARTICLES)
    const pWy0 = new Float32Array(MAX_PARTICLES)
    const pWx1 = new Float32Array(MAX_PARTICLES)
    const pWy1 = new Float32Array(MAX_PARTICLES)
    const pWx2 = new Float32Array(MAX_PARTICLES)
    const pWy2 = new Float32Array(MAX_PARTICLES)
    const pLayer = new Uint8Array(MAX_PARTICLES)
    const pFlags = new Uint8Array(MAX_PARTICLES)
    const heroBigMask = new Uint8Array(MAX_PARTICLES)

    // Pre-allocated typed GPU line batch buffers (6 buckets x (ax, ay, bx, by))
    const edgeBuckets: Float32Array[] = Array.from(
      { length: EDGE_STYLES.length },
      () => new Float32Array(MAX_BUCKET_EDGES * 4)
    )
    const edgeCounts = new Int32Array(EDGE_STYLES.length)

    // Pre-allocated click/tap shockwave pulse ring buffer (zero GC allocations)
    const MAX_WAVES = 4
    const WAVE_DURATION_MS = 680
    const waveX = new Float32Array(MAX_WAVES)
    const waveY = new Float32Array(MAX_WAVES)
    const waveBorn = new Float64Array(MAX_WAVES)
    let waveSlot = 0

    let pCount = 0
    const spatialGrid = new SpatialHashGrid()
    const neighborBuf = new Int32Array(MAX_PARTICLES)
    let rectDirty = true
    let canvasLeft = 0
    let canvasTop = 0

    const syncCanvasRect = () => {
      const rect = canvas.getBoundingClientRect()
      const contRect = container.getBoundingClientRect()
      canvasLeft = rect.left
      canvasTop = rect.top
      containerBounds.left = contRect.left
      containerBounds.top = contRect.top
      containerBounds.right = contRect.right
      containerBounds.bottom = contRect.bottom
      rectDirty = false
    }

    const init = () => {
      pCount = 0
      const canvasRect = canvas.getBoundingClientRect()
      const bandRect = spawnBand.getBoundingClientRect()
      if (!canvasRect.width || !bandRect.width) return

      syncCanvasRect()

      const bandLeft = bandRect.left - canvasRect.left
      const bandTop = bandRect.top - canvasRect.top
      const bandWidth = bandRect.width
      const bandHeight = bandRect.height

      bandBounds.left = bandLeft
      bandBounds.top = bandTop
      bandBounds.right = bandLeft + bandWidth
      bandBounds.bottom = bandTop + bandHeight

      isMobileViewport = window.innerWidth < 768
      const scatterScale = isMobileViewport ? 0.65 : 1
      const sizeScale = isMobileViewport ? 0.76 : 1

      const targetMax = isMobileViewport ? 72 : 136
      const margin = isMobileViewport ? 8 : 14
      const usableW = Math.max(24, bandWidth - margin * 2)
      const usableH = Math.max(24, bandHeight - margin * 2)

      const aspect = usableW / usableH
      const numY = Math.max(2, Math.round(Math.sqrt(targetMax / aspect)))
      const numX = Math.max(
        2,
        Math.min(Math.floor(targetMax / numY), Math.round(numY * aspect))
      )
      const stepX = usableW / numX
      const stepY = usableH / numY

      // Evenly mark ~6 hero large triangles on desktop (~4 on mobile) without extra heap Sets
      heroBigMask.fill(0)
      const bigTarget = isMobileViewport ? 4 : 6
      for (let k = 0; k < bigTarget; k++) {
        const idx =
          numX >= numY
            ? ((k * 3 + 1) % numY) * numX +
              Math.min(numX - 1, Math.floor(((k + 0.5) * numX) / bigTarget))
            : Math.min(numY - 1, Math.floor(((k + 0.5) * numY) / bigTarget)) * numX +
              ((k * 2) % numX)
        if (idx < MAX_PARTICLES) heroBigMask[idx] = 1
      }

      let idCounter = 0
      for (let gy = 0; gy < numY && idCounter < MAX_PARTICLES; gy++) {
        for (let gx = 0; gx < numX && idCounter < MAX_PARTICLES; gx++) {
          const i = idCounter++
          const isHeroBig = heroBigMask[i] === 1
          const px = bandLeft + margin + (gx + 0.15 + Math.random() * 0.7) * stepX
          const py = bandTop + margin + (gy + 0.15 + Math.random() * 0.7) * stepY

          const isCircle = !isHeroBig && Math.random() < 0.25
          const isWheel = !isCircle && Math.random() < 0.45
          const isCrosser = !isCircle && i % 4 === 0

          let flags = 0
          if (isCircle) flags |= FLAG_CIRCLE
          if (isWheel) flags |= FLAG_WHEEL
          if (isCrosser) flags |= FLAG_CROSSER
          pFlags[i] = flags

          const layerRoll = Math.random()
          const layer = layerRoll < 0.16 ? 0 : layerRoll < 0.86 ? 1 : 2
          pLayer[i] = layer

          let rawSize: number
          if (isHeroBig) {
            rawSize = 30.0 + Math.random() * 10.0
          } else if (isCircle) {
            rawSize = 2.0 + Math.random() * 2.0
          } else {
            const sizeRoll = Math.random()
            if (sizeRoll < 0.56) {
              rawSize = 2.9 + Math.random() * 2.4
            } else if (sizeRoll < 0.85) {
              rawSize = 6.8 + Math.random() * 4.2
            } else {
              rawSize = 13.5 + Math.random() * 5.5
            }
          }

          const baseSize = rawSize * sizeScale
          pBaseSize[i] = baseSize
          pSize[i] = baseSize
          pAlpha[i] = 1
          pDensity[i] = Math.random() * 26 + 6

          pX[i] = px
          pY[i] = py
          pBaseX[i] = px
          pBaseY[i] = py

          pAngle[i] = Math.random() * Math.PI * 2
          pRotSpeed[i] = (Math.random() - 0.5) * 0.005

          const layerSpeed = layer === 0 ? 0.78 : layer === 1 ? 1.0 : 1.18
          let targetSpeed: number
          if (isCrosser) {
            targetSpeed = (0.58 + Math.random() * 0.34) * sizeScale
            const dir = Math.floor(i / 4) % 2 === 0 ? 1 : -1
            pVx[i] = dir * targetSpeed
            pVy[i] = (Math.random() - 0.5) * 0.08 * sizeScale
          } else {
            targetSpeed = (0.24 + Math.random() * 0.3) * layerSpeed * sizeScale
            const driftAngle = Math.random() * Math.PI * 2
            pVx[i] = Math.cos(driftAngle) * targetSpeed
            pVy[i] = Math.sin(driftAngle) * targetSpeed
          }
          pInvTargetSpeedSq[i] = 1 / (targetSpeed * targetSpeed)

          const initPhase = Math.random() * Math.PI * 2
          const stepPhase = 0.016 + Math.random() * 0.018
          pOscC[i] = Math.cos(initPhase)
          pOscS[i] = Math.sin(initPhase)
          pOscStepC[i] = Math.cos(stepPhase)
          pOscStepS[i] = Math.sin(stepPhase)

          const flightAngle = Math.random() * Math.PI * 2
          const distance = (150 + Math.random() * 290) * scatterScale
          pScatterX[i] = Math.cos(flightAngle) * distance
          pScatterY[i] =
            Math.sin(flightAngle) * distance -
            (70 + Math.random() * 140) * scatterScale
          pScatterBias[i] = 0.7 + Math.random() * 0.65

          pWx0[i] = px
          pWy0[i] = py
          pWx1[i] = px
          pWy1[i] = py
          pWx2[i] = px
          pWy2[i] = py
        }
      }

      pCount = idCounter
      const cellSize = isMobileViewport ? 60 : 84
      spatialGrid.configure(width, height, cellSize, pCount)
    }

    const setCanvasDimensions = () => {
      const nextWidth = canvas.clientWidth
      const nextHeight = canvas.clientHeight
      if (!nextWidth || !nextHeight || nextWidth < 2 || nextHeight < 2) return
      const isSmallScreen = window.innerWidth < 768
      if (
        Math.abs(nextWidth - width) < 2 &&
        Math.abs(nextHeight - height) < (isSmallScreen ? 60 : 2) &&
        pCount > 0
      ) {
        rectDirty = true
        return
      }
      // Cap DPR tightly on mobile (1.5x max) to keep GPU canvas buffers lightweight
      devicePixelRatio = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2)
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
    let lastClientX = -1000
    let lastClientY = -1000
    let pointerActive = false
    let isTouchInteraction = false
    let touchHoldUntil = 0
    let lastFrameTime = 0
    let downClientX = -1000
    let downClientY = -1000
    let downTime = 0
    let latchedTri = -1
    let snapX = 0
    let snapY = 0
    let snapUntil = 0

    // Mobile gyroscope low-pass state (normalized -1..1 relative to initial resting tilt)
    let gyroX = 0
    let gyroY = 0
    let targetGyroX = 0
    let targetGyroY = 0
    let baseBeta: number | null = null
    let baseGamma: number | null = null

    const markRectDirty = () => {
      rectDirty = true
    }

    const isInsideVisibleHero = (cx: number, cy: number, lx: number, ly: number) =>
      cx >= containerBounds.left &&
      cx <= containerBounds.right &&
      cy >= containerBounds.top &&
      cy <= containerBounds.bottom &&
      lx >= 0 &&
      lx <= width &&
      ly >= 0 &&
      ly <= height

    const pointerMoveHandler = (e: PointerEvent) => {
      if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return
      if (e.type === "pointerdown" || rectDirty) syncCanvasRect()
      if (e.type === "pointerdown") {
        downClientX = e.clientX
        downClientY = e.clientY
        downTime = performance.now()
      }
      lastClientX = e.clientX
      lastClientY = e.clientY
      const localX = e.clientX - canvasLeft
      const localY = e.clientY - canvasTop
      const isTouch = e.pointerType !== "mouse"
      if (!isInsideVisibleHero(e.clientX, e.clientY, localX, localY)) {
        pointerActive = false
        touchHoldUntil = 0
        isTouchInteraction = false
        latchedTri = -1
        return
      }
      isTouchInteraction = isTouch
      touchHoldUntil = 0
      targetX = localX
      targetY = localY
      if (!pointerActive || isTouch) {
        if (!pointerActive) {
          mouseX = targetX
          mouseY = targetY
        }
        pointerActive = true
      }
    }

    const pointerEndHandler = (e: PointerEvent) => {
      const targetEl = e.target as HTMLElement | null
      const hitInteractive = Boolean(targetEl?.closest("a, button, input, textarea"))
      if (!hitInteractive && downTime > 0 && performance.now() - downTime < 420) {
        if (rectDirty) syncCanvasRect()
        const lx = e.clientX - canvasLeft
        const ly = e.clientY - canvasTop
        const moved = Math.hypot(e.clientX - downClientX, e.clientY - downClientY)
        if (moved < 14 && isInsideVisibleHero(e.clientX, e.clientY, lx, ly)) {
          waveX[waveSlot] = lx
          waveY[waveSlot] = ly
          waveBorn[waveSlot] = performance.now()
          waveSlot = (waveSlot + 1) & (MAX_WAVES - 1)
        }
      }
      downTime = 0

      if (e.pointerType !== "mouse" && pointerActive) {
        touchHoldUntil = performance.now() + 550
      }
    }

    const pointerCancelHandler = () => {
      pointerActive = false
      touchHoldUntil = 0
      isTouchInteraction = false
      latchedTri = -1
    }

    const mouseLeaveHandler = () => {
      pointerActive = false
      touchHoldUntil = 0
      isTouchInteraction = false
      latchedTri = -1
    }

    const deviceOrientationHandler = (e: DeviceOrientationEvent) => {
      if (reduceMotion || window.innerWidth >= 768) return
      if (e.gamma === null || e.beta === null) return
      if (baseBeta === null || baseGamma === null) {
        baseBeta = e.beta
        baseGamma = e.gamma
        return
      }
      const dGamma = e.gamma - baseGamma
      const dBeta = e.beta - baseBeta
      targetGyroX = Math.max(-1, Math.min(1, dGamma / 22))
      targetGyroY = Math.max(-1, Math.min(1, dBeta / 22))
    }

    window.addEventListener("pointerdown", pointerMoveHandler, { passive: true })
    window.addEventListener("pointermove", pointerMoveHandler, { passive: true })
    window.addEventListener("pointerup", pointerEndHandler, { passive: true })
    window.addEventListener("pointercancel", pointerCancelHandler, { passive: true })
    window.addEventListener("blur", pointerCancelHandler)
    document.addEventListener("mouseleave", mouseLeaveHandler)
    window.addEventListener("scroll", markRectDirty, { passive: true })
    window.addEventListener("resize", markRectDirty, { passive: true })
    if (typeof DeviceOrientationEvent !== "undefined") {
      window.addEventListener("deviceorientation", deviceOrientationHandler, {
        passive: true,
      })
    }

    let isDestroyed = false
    let isRunning = false

    const stopLoop = () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
        animationFrameId.current = 0
      }
      isRunning = false
    }

    const traceShapePath = (i: number) => {
      const x = pX[i]
      const y = pY[i]
      if (pFlags[i] & FLAG_CIRCLE) {
        const r = pSize[i] * 0.76
        ctx.moveTo(x + r, y)
        ctx.arc(x, y, r, 0, Math.PI * 2)
      } else {
        ctx.moveTo(pWx0[i], pWy0[i])
        ctx.lineTo(pWx1[i], pWy1[i])
        ctx.lineTo(pWx2[i], pWy2[i])
        ctx.closePath()
      }
    }

    const animate = (now: number) => {
      if (isDestroyed || !isVisible.current || document.hidden) {
        isRunning = false
        animationFrameId.current = 0
        return
      }

      const scatterProgress =
        externalScatterRef?.current != null
          ? externalScatterRef.current.progress
          : scatterStateRef.current.progress

      // Skip clear/physics/stroke pass once Hero is completely scrolled off-screen
      if (scatterProgress >= 0.995) {
        if (lastFrameTime !== -1) {
          ctx.clearRect(0, 0, width, height)
          lastFrameTime = -1
        }
        if (!isDestroyed && isVisible.current && !document.hidden) {
          animationFrameId.current = requestAnimationFrame(animate)
        } else {
          isRunning = false
          animationFrameId.current = 0
        }
        return
      }

      // Normalize delta-time against 60 FPS so motion matches cleanly on 60Hz-120Hz displays
      const dt =
        lastFrameTime > 0
          ? Math.min(2.2, Math.max(0.35, (now - lastFrameTime) / 16.6667))
          : 1
      lastFrameTime = now

      ctx.clearRect(0, 0, width, height)

      if (
        isTouchInteraction &&
        ((touchHoldUntil > 0 && now >= touchHoldUntil) || scatterProgress > 0.04)
      ) {
        pointerActive = false
        touchHoldUntil = 0
        isTouchInteraction = false
      }

      // Precompute exponential damping factors once per frame
      const followReturn = 1 - Math.exp(LN_FOLLOW_RETURN * dt)
      const followScatter = 1 - Math.exp(LN_FOLLOW_SCATTER * dt)
      const followRepel =
        1 - Math.exp((isMobileViewport ? LN_FOLLOW_MOBILE : LN_FOLLOW_DESKTOP) * dt)
      const ptrLerp =
        1 - Math.exp((isTouchInteraction ? LN_PTR_TOUCH : LN_PTR_MOUSE) * dt)

      if (pointerActive && scatterProgress < 0.15) {
        if (rectDirty) {
          syncCanvasRect()
          targetX = lastClientX - canvasLeft
          targetY = lastClientY - canvasTop
          if (!isInsideVisibleHero(lastClientX, lastClientY, targetX, targetY)) {
            pointerActive = false
            touchHoldUntil = 0
            isTouchInteraction = false
          }
        }
        if (pointerActive) {
          mouseX += (targetX - mouseX) * ptrLerp
          mouseY += (targetY - mouseY) * ptrLerp
        }
      }

      const cursorLive =
        pointerActive &&
        scatterProgress < 0.15 &&
        mouseX >= 0 &&
        mouseX <= width &&
        mouseY >= 0 &&
        mouseY <= height

      const len = pCount
      spatialGrid.clear()

      const bandW = bandBounds.right - bandBounds.left
      const bandH = bandBounds.bottom - bandBounds.top
      const bandMaxPad = Math.min(bandW * 0.25, bandH * 0.25)
      const midX = (bandBounds.left + bandBounds.right) * 0.5
      const midY = (bandBounds.top + bandBounds.bottom) * 0.5

      const hoverRadius = isMobileViewport ? 145 : 165
      const hoverRadiusSq = hoverRadius * hoverRadius
      const invHoverRadius = 1 / hoverRadius
      const baseMaxPush = isMobileViewport ? 110 : 135
      const allowRepel = cursorLive

      // Smooth 3-plane mobile gyroscope parallax across NameSVG, particles, and portrait
      if (isMobileViewport) {
        gyroX += (targetGyroX - gyroX) * 0.08 * dt
        gyroY += (targetGyroY - gyroY) * 0.08 * dt
        if (Math.abs(gyroX) > 0.002 || Math.abs(gyroY) > 0.002) {
          if (nameGyroRef.current) {
            // Account for mobile 90deg clockwise rotation so parallax aligns with physical tilt
            nameGyroRef.current.style.transform = `translate3d(${(gyroY * 4.5).toFixed(1)}px, ${(-gyroX * 5.5).toFixed(1)}px, 0)`
          }
          if (photoGyroRef.current) {
            photoGyroRef.current.style.transform = `translate3d(${(-gyroX * 6.5).toFixed(1)}px, ${(-gyroY * 5.0).toFixed(1)}px, 0)`
          }
        }
      }

      const maxWaveR = isMobileViewport ? 185 : 275
      const waveBand = 34
      const waveStrength = isMobileViewport ? 36 : 48
      let anyWaveActive = false
      for (let w = 0; w < MAX_WAVES; w++) {
        const born = waveBorn[w]
        if (born > 0 && now - born >= 0 && now - born < WAVE_DURATION_MS) {
          anyWaveActive = true
          break
        }
      }

      // Pass 1: Physics integration + C_3 rotational symmetry + SpatialHashGrid insertion
      for (let i = 0; i < len; i++) {
        let flags = pFlags[i]
        const isCircle = (flags & FLAG_CIRCLE) !== 0
        const isWheel = (flags & FLAG_WHEEL) !== 0
        const isCrosser = (flags & FLAG_CROSSER) !== 0

        let bx = pBaseX[i]
        let by = pBaseY[i]
        let driftDeltaX = 0
        let driftDeltaY = 0

        if (!reduceMotion && width > 0 && height > 0) {
          const prevBaseX = bx
          const prevBaseY = by
          let vx = pVx[i]
          let vy = pVy[i]

          // Advance S^1 unitary phasor without per-frame Math.sin/cos calls
          if (!isCrosser) {
            const oc = pOscC[i]
            const os = pOscS[i]
            let nc = oc * pOscStepC[i] - os * pOscStepS[i]
            let ns = oc * pOscStepS[i] + os * pOscStepC[i]
            const invNorm = 1.5 - 0.5 * (nc * nc + ns * ns)
            nc *= invNorm
            ns *= invNorm
            pOscC[i] = nc
            pOscS[i] = ns

            const turn = ns * 0.012 * dt
            const cosT = 1 - 0.5 * turn * turn
            const nvx = vx * cosT - vy * turn
            const nvy = vx * turn + vy * cosT
            vx = nvx
            vy = nvy
          }

          // Newton inverse-sqrt speed relaxation (zero Math.sqrt)
          const vSq = vx * vx + vy * vy
          if (vSq > 0.0001) {
            const rel = Math.min(4, Math.max(-0.8, vSq * pInvTargetSpeedSq[i] - 1))
            const damp = 1 - 0.04 * dt * rel
            vx *= damp
            vy *= damp
          }

          bx += vx * dt
          by += vy * dt

          if (!isWheel) {
            pAngle[i] += pRotSpeed[i] * dt
          }

          const pad = Math.min(pBaseSize[i] + 3, bandMaxPad)
          const minX = Math.min(bandBounds.left + pad, midX)
          const maxX = Math.max(bandBounds.right - pad, midX)
          const minY = Math.min(bandBounds.top + pad, midY)
          const maxY = Math.max(bandBounds.bottom - pad, midY)

          if (bx <= minX) {
            bx = minX
            vx = Math.abs(vx)
          } else if (bx >= maxX) {
            bx = maxX
            vx = -Math.abs(vx)
          }

          if (by <= minY) {
            by = minY
            vy = Math.abs(vy)
          } else if (by >= maxY) {
            by = maxY
            vy = -Math.abs(vy)
          }

          pBaseX[i] = bx
          pBaseY[i] = by
          pVx[i] = vx
          pVy[i] = vy
          driftDeltaX = bx - prevBaseX
          driftDeltaY = by - prevBaseY
        }

        const bias = pScatterBias[i]
        const clampedScatter = scatterProgress * bias > 1 ? 1 : scatterProgress * bias
        const homeX = bx + pScatterX[i] * clampedScatter
        const homeY = by + pScatterY[i] * clampedScatter

        const alpha = Math.max(0, 1 - clampedScatter * 0.92)
        const size = pBaseSize[i] * (1 - clampedScatter * 0.35)
        pAlpha[i] = alpha
        pSize[i] = size

        let desiredX = homeX
        let desiredY = homeY
        let hasRepel = false
        let waveHit = false

        if (allowRepel) {
          const rdx = mouseX - homeX
          const rdy = mouseY - homeY
          const distSq = rdx * rdx + rdy * rdy
          if (distSq > 0.0001 && distSq < hoverRadiusSq) {
            const dist = Math.sqrt(distSq)
            const falloff = (hoverRadius - dist) * invHoverRadius
            const maxPush = baseMaxPush + pDensity[i] * 1.4
            const push = (falloff * (0.45 + 0.55 * falloff) * maxPush) / dist
            desiredX -= rdx * push
            desiredY -= rdy * push
            hasRepel = true
          }
        }

        // Radial shockwave pulse deflection (skipped completely when no wave active; zero wasted sqrt)
        if (anyWaveActive) {
          for (let w = 0; w < MAX_WAVES; w++) {
            const born = waveBorn[w]
            if (born <= 0) continue
            const age = now - born
            if (age < 0 || age >= WAVE_DURATION_MS) continue
            const wR = 10 + (age / WAVE_DURATION_MS) * maxWaveR
            const wdx = homeX - waveX[w]
            const wdy = homeY - waveY[w]
            const distSq = wdx * wdx + wdy * wdy
            const outerR = wR + waveBand
            const innerR = wR > waveBand ? wR - waveBand : 0
            if (distSq > outerR * outerR || distSq < innerR * innerR || distSq < 0.01) continue
            const dist = Math.sqrt(distSq)
            const delta = Math.abs(dist - wR)
            if (delta < waveBand) {
              const n = delta / waveBand
              const gain = (1 - n * n) * (1 - age / WAVE_DURATION_MS)
              const kick = (gain * waveStrength) / dist
              desiredX += wdx * kick
              desiredY += wdy * kick
              hasRepel = true
              waveHit = true
            }
          }
        }

        const prevX = pX[i]
        const prevY = pY[i]
        const follow = hasRepel
          ? followRepel
          : scatterProgress > 0.01
            ? followScatter
            : followReturn

        let nx = prevX + (desiredX - prevX) * follow + driftDeltaX
        let ny = prevY + (desiredY - prevY) * follow + driftDeltaY

        if (!hasRepel) {
          if (Math.abs(desiredX - nx) <= 0.05) nx = desiredX
          if (Math.abs(desiredY - ny) <= 0.05) ny = desiredY
        }

        pX[i] = nx
        pY[i] = ny

        // Rolling wheel physics: angular increment proportional to screen speed / radius
        if (isWheel && !reduceMotion) {
          const stepX = nx - prevX
          const stepY = ny - prevY
          const moveSq = stepX * stepX + stepY * stepY
          if (moveSq > 0.000001) {
            const moveDist = Math.sqrt(moveSq)
            const sign =
              Math.abs(stepX) >= Math.abs(stepY) * 0.45
                ? stepX >= 0 ? 1 : -1
                : stepY >= 0 ? 1 : -1
            const wheelRadius = size > 14 ? size : 14
            const omega = Math.min(0.032 * dt, (moveDist / wheelRadius) * 0.42)
            pAngle[i] += sign * omega
          }
        }

        if (
          waveHit ||
          scatterProgress > 0.02 ||
          Math.abs(nx - homeX) > 2.0 ||
          Math.abs(ny - homeY) > 2.0
        ) {
          flags |= FLAG_ACTIVE
        } else {
          flags &= ~FLAG_ACTIVE
        }
        pFlags[i] = flags

        // Equilateral C_3 symmetry: 1 sin/cos rotates top vector (0, -r), +/-120 deg recovers other two
        const r = isCircle ? size * 0.76 : size
        const theta = pAngle[i]
        const x0 = r * Math.sin(theta)
        const y0 = -r * Math.cos(theta)
        const hx0 = -0.5 * x0
        const hy0 = -0.5 * y0
        const sx0 = SQRT3_HALF * x0
        const sy0 = SQRT3_HALF * y0

        pWx0[i] = nx + x0
        pWy0[i] = ny + y0
        pWx1[i] = nx + hx0 - sy0
        pWy1[i] = ny + sx0 + hy0
        pWx2[i] = nx + hx0 + sy0
        pWy2[i] = ny - sx0 + hy0

        spatialGrid.insert(i, nx, ny)
      }

      ctx.save()
      ctx.translate(-gyroX * 3.5, -gyroY * 2.5)

      // Pass 2: Draw shapes batched Light -> Dark -> Darker
      if (scatterProgress <= 0.01) {
        for (let layer = 0; layer <= 2; layer++) {
          const style = LAYER_STYLES[layer]
          ctx.beginPath()
          for (let i = 0; i < len; i++) {
            if (pLayer[i] === layer) traceShapePath(i)
          }
          ctx.strokeStyle = `rgba(${style.rgb}, ${style.alpha})`
          ctx.lineWidth = style.width
          ctx.stroke()
        }
      } else {
        for (let layer = 0; layer <= 2; layer++) {
          const style = LAYER_STYLES[layer]
          for (let i = 0; i < len; i++) {
            if (pLayer[i] !== layer || pAlpha[i] <= 0.02) continue
            ctx.beginPath()
            traceShapePath(i)
            ctx.strokeStyle = `rgba(${style.rgb}, ${style.alpha * pAlpha[i]})`
            ctx.lineWidth =
              layer > 0 && pBaseSize[i] > 9 ? style.width + 0.15 : style.width
            ctx.stroke()
          }
        }
      }

      // Pass 3: O(N) SpatialGrid separation + Triangle-Inequality culled edge bucketing
      const maxVtxDist = isMobileViewport ? 44 : 62
      const maxVtxDistSq = maxVtxDist * maxVtxDist
      const invMaxVtxDist = 1 / maxVtxDist
      const closeGlowDistSq = isMobileViewport ? 64 : 121
      const minCenterSep = isMobileViewport ? 18 : 26
      const minCenterSepSq = minCenterSep * minCenterSep
      const invMinSepSq = 1 / minCenterSepSq
      const sepStrength = (0.075 / minCenterSep) * dt
      const checkSep = !reduceMotion && scatterProgress < 0.05

      edgeCounts.fill(0)

      for (let i = 0; i < len; i++) {
        const ai = pAlpha[i]
        if (ai <= 0.02) continue

        const px = pX[i]
        const py = pY[i]
        const bx = pBaseX[i]
        const by = pBaseY[i]
        const layerI = pLayer[i]
        const flagsI = pFlags[i]
        const sizeI = pSize[i]
        const iWx0 = pWx0[i]
        const iWy0 = pWy0[i]
        const iWx1 = pWx1[i]
        const iWy1 = pWy1[i]
        const iWx2 = pWx2[i]
        const iWy2 = pWy2[i]

        const nCount = spatialGrid.queryNeighbors(px, py, neighborBuf, 1)

        for (let k = 0; k < nCount; k++) {
          const j = neighborBuf[k]
          if (j <= i) continue
          const aj = pAlpha[j]
          if (aj <= 0.02) continue

          // Quadratic C^1 smooth separation on same depth tier (zero Math.sqrt)
          const flagsJ = pFlags[j]
          if (
            checkSep &&
            pLayer[j] === layerI &&
            ((flagsI | flagsJ) & FLAG_CROSSER) === 0
          ) {
            const cdx = bx - pBaseX[j]
            const cdy = by - pBaseY[j]
            const cDistSq = cdx * cdx + cdy * cdy
            if (cDistSq > 0.01 && cDistSq < minCenterSepSq) {
              const force = (1 - cDistSq * invMinSepSq) * sepStrength
              pVx[i] += cdx * force
              pVy[i] += cdy * force
              pVx[j] -= cdx * force
              pVy[j] -= cdy * force
            }
          }

          // Triangle-Inequality upper bound: ||v_a - v_b|| >= ||c_i - c_j|| - (R_i + R_j)
          const cxDiff = px - pX[j]
          const cyDiff = py - pY[j]
          const cutoff = maxVtxDist + sizeI + pSize[j]
          if (cxDiff * cxDiff + cyDiff * cyDiff > cutoff * cutoff) continue

          const jWx0 = pWx0[j]
          const jWy0 = pWy0[j]
          const jWx1 = pWx1[j]
          const jWy1 = pWy1[j]
          const jWx2 = pWx2[j]
          const jWy2 = pWy2[j]

          let bestDistSq = maxVtxDistSq
          let ax = 0
          let ay = 0
          let bxp = 0
          let byp = 0

          let dx = iWx0 - jWx0
          let dy = iWy0 - jWy0
          let dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx0; ay = iWy0; bxp = jWx0; byp = jWy0 }
          dx = iWx0 - jWx1; dy = iWy0 - jWy1; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx0; ay = iWy0; bxp = jWx1; byp = jWy1 }
          dx = iWx0 - jWx2; dy = iWy0 - jWy2; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx0; ay = iWy0; bxp = jWx2; byp = jWy2 }

          dx = iWx1 - jWx0; dy = iWy1 - jWy0; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx1; ay = iWy1; bxp = jWx0; byp = jWy0 }
          dx = iWx1 - jWx1; dy = iWy1 - jWy1; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx1; ay = iWy1; bxp = jWx1; byp = jWy1 }
          dx = iWx1 - jWx2; dy = iWy1 - jWy2; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx1; ay = iWy1; bxp = jWx2; byp = jWy2 }

          dx = iWx2 - jWx0; dy = iWy2 - jWy0; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx2; ay = iWy2; bxp = jWx0; byp = jWy0 }
          dx = iWx2 - jWx1; dy = iWy2 - jWy1; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx2; ay = iWy2; bxp = jWx1; byp = jWy1 }
          dx = iWx2 - jWx2; dy = iWy2 - jWy2; dSq = dx * dx + dy * dy
          if (dSq < bestDistSq) { bestDistSq = dSq; ax = iWx2; ay = iWy2; bxp = jWx2; byp = jWy2 }

          if (bestDistSq < maxVtxDistSq) {
            const closeness = 1 - Math.sqrt(bestDistSq) * invMaxVtxDist
            const edgeAlpha = ai < aj ? ai : aj
            const eff = closeness * edgeAlpha
            const isOrange =
              ((flagsI | flagsJ) & FLAG_ACTIVE) !== 0 || bestDistSq < closeGlowDistSq

            const bucket = isOrange
              ? eff >= 0.48
                ? 5
                : 4
              : Math.min(3, (eff * 4) | 0)

            const cnt = edgeCounts[bucket]
            if (cnt < MAX_BUCKET_EDGES) {
              const offset = cnt << 2
              const buf = edgeBuckets[bucket]
              buf[offset] = ax
              buf[offset + 1] = ay
              buf[offset + 2] = bxp
              buf[offset + 3] = byp
              edgeCounts[bucket] = cnt + 1
            }
          }
        }
      }

      // Pass 4: Flush batched GPU line segments (max 6 strokes total vs 150-300 individual draws)
      for (let b = 0; b < EDGE_STYLES.length; b++) {
        const cnt = edgeCounts[b]
        if (cnt === 0) continue
        const buf = edgeBuckets[b]
        const style = EDGE_STYLES[b]
        ctx.beginPath()
        for (let e = 0, limit = cnt << 2; e < limit; e += 4) {
          ctx.moveTo(buf[e], buf[e + 1])
          ctx.lineTo(buf[e + 2], buf[e + 3])
        }
        ctx.strokeStyle = style.stroke
        ctx.lineWidth = style.width
        ctx.stroke()
      }

      // Subtle expanding shockwave hairline rings
      for (let w = 0; w < MAX_WAVES; w++) {
        const born = waveBorn[w]
        if (born <= 0) continue
        const age = now - born
        if (age < 0 || age >= WAVE_DURATION_MS) continue
        const p = age / WAVE_DURATION_MS
        const wR = 10 + p * maxWaveR
        const alpha = (1 - p) * (1 - p) * 0.42
        ctx.beginPath()
        ctx.strokeStyle = `rgba(251, 156, 40, ${alpha})`
        ctx.lineWidth = 0.85
        ctx.arc(waveX[w], waveY[w], wR, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Pass 5: Orange cursor dot + magnetic elastic snap/pluck tether (zero-alloc scalar registers)
      let candVertX = 0
      let candVertY = 0
      const pickClosestVertex = (j: number) => {
        const cx = pX[j]
        const cy = pY[j]
        const dmX = mouseX - cx
        const dmY = mouseY - cy
        const x0 = pWx0[j]
        const y0 = pWy0[j]
        const x1 = pWx1[j]
        const y1 = pWy1[j]
        const x2 = pWx2[j]
        const y2 = pWy2[j]
        const d0 = (x0 - cx) * dmX + (y0 - cy) * dmY
        const d1 = (x1 - cx) * dmX + (y1 - cy) * dmY
        const d2 = (x2 - cx) * dmX + (y2 - cy) * dmY
        if (d1 >= d0 && d1 >= d2) {
          candVertX = x1
          candVertY = y1
        } else if (d2 >= d0 && d2 >= d1) {
          candVertX = x2
          candVertY = y2
        } else {
          candVertX = x0
          candVertY = y0
        }
      }

      if (cursorLive) {
        const dotFade = 1 - scatterProgress / 0.15
        const grabRadius = isMobileViewport ? 155 : 210
        const breakRadius = isMobileViewport ? 210 : 280
        let nearVx = 0
        let nearVy = 0
        let currentDist = breakRadius
        let foundTri = false

        // Magnetic latch until breakRadius, then elastic snap release with orange spark ring
        if (
          latchedTri >= 0 &&
          latchedTri < len &&
          (pFlags[latchedTri] & FLAG_CIRCLE) === 0 &&
          pAlpha[latchedTri] > 0.05
        ) {
          pickClosestVertex(latchedTri)
          const d = Math.hypot(candVertX - mouseX, candVertY - mouseY)
          if (d <= breakRadius) {
            nearVx = candVertX
            nearVy = candVertY
            currentDist = d
            foundTri = true
          } else {
            snapX = candVertX
            snapY = candVertY
            snapUntil = now + 220
            pVx[latchedTri] += (pX[latchedTri] - mouseX) * 0.008
            pVy[latchedTri] += (pY[latchedTri] - mouseY) * 0.008
            latchedTri = -1
          }
        } else {
          latchedTri = -1
        }

        if (!foundTri) {
          let bestDistSq = grabRadius * grabRadius
          const mCount = spatialGrid.queryNeighbors(mouseX, mouseY, neighborBuf, 3)
          for (let k = 0; k < mCount; k++) {
            const j = neighborBuf[k]
            if ((pFlags[j] & FLAG_CIRCLE) !== 0 || pAlpha[j] <= 0.05) continue
            pickClosestVertex(j)
            const dx = candVertX - mouseX
            const dy = candVertY - mouseY
            const dSq = dx * dx + dy * dy
            if (dSq < bestDistSq) {
              bestDistSq = dSq
              nearVx = candVertX
              nearVy = candVertY
              latchedTri = j
              foundTri = true
            }
          }
          if (foundTri) currentDist = Math.sqrt(bestDistSq)
        }

        if (foundTri) {
          const tension = Math.max(
            0,
            (currentDist - grabRadius * 0.55) / (breakRadius - grabRadius * 0.55)
          )
          const tetherAlpha = Math.max(0.28, 1 - tension * 0.45) * dotFade
          const midX = (mouseX + nearVx) * 0.5
          const midY = (mouseY + nearVy) * 0.5
          const ldx = nearVx - mouseX
          const ldy = nearVy - mouseY
          const invL = currentDist > 0.01 ? 1 / currentDist : 0
          const bow = tension * 14
          ctx.beginPath()
          ctx.strokeStyle = `rgba(251, 156, 40, ${0.86 * tetherAlpha})`
          ctx.lineWidth = 0.85 + tension * 0.45
          ctx.moveTo(mouseX, mouseY)
          ctx.quadraticCurveTo(
            midX - ldy * invL * bow,
            midY + ldx * invL * bow,
            nearVx,
            nearVy
          )
          ctx.stroke()
        }

        ctx.beginPath()
        ctx.strokeStyle = `rgba(251, 156, 40, ${0.32 * dotFade})`
        ctx.lineWidth = 1
        ctx.arc(mouseX, mouseY, 6, 0, Math.PI * 2)
        ctx.stroke()

        ctx.beginPath()
        ctx.fillStyle = `rgba(251, 156, 40, ${0.95 * dotFade})`
        ctx.arc(mouseX, mouseY, 2.8, 0, Math.PI * 2)
        ctx.fill()
      } else {
        latchedTri = -1
      }

      if (now < snapUntil) {
        const sf = (snapUntil - now) / 220
        ctx.beginPath()
        ctx.strokeStyle = `rgba(251, 156, 40, ${0.75 * sf})`
        ctx.lineWidth = 1
        ctx.arc(snapX, snapY, 2.5 + (1 - sf) * 6.5, 0, Math.PI * 2)
        ctx.stroke()
      }

      ctx.restore()

      if (!isDestroyed && isVisible.current && !document.hidden) {
        animationFrameId.current = requestAnimationFrame(animate)
      } else {
        isRunning = false
        animationFrameId.current = 0
      }
    }

    const startLoop = () => {
      if (isDestroyed || isRunning || !isVisible.current || document.hidden) return
      lastFrameTime = 0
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

    const handlePageShow = (e: PageTransitionEvent) => {
      if (!e.persisted || isDestroyed) return
      setCanvasDimensions()
      startLoop()
      registerGsap()
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    window.addEventListener("pageshow", handlePageShow)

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
      window.removeEventListener("pageshow", handlePageShow)
      window.removeEventListener("pointerdown", pointerMoveHandler)
      window.removeEventListener("pointermove", pointerMoveHandler)
      window.removeEventListener("pointerup", pointerEndHandler)
      window.removeEventListener("pointercancel", pointerCancelHandler)
      window.removeEventListener("blur", pointerCancelHandler)
      document.removeEventListener("mouseleave", mouseLeaveHandler)
      window.removeEventListener("scroll", markRectDirty)
      window.removeEventListener("resize", markRectDirty)
      if (typeof DeviceOrientationEvent !== "undefined") {
        window.removeEventListener("deviceorientation", deviceOrientationHandler)
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      observer.unobserve(container)
      // Explicitly release canvas GPU backing buffer on route change so mobile back nav won't OOM
      canvas.width = 0
      canvas.height = 0
    }
  }, [])

  return (
    <header
      ref={containerRef}
      className="relative w-full bg-white min-h-[100svh] md:min-h-screen"
      style={{ touchAction: "pan-y" }}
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
          {/* ── Particle band reference (defines exact movement & spawn rect like before) ── */}
          <div
            ref={spawnBandRef}
            aria-hidden="true"
            className="absolute pointer-events-none w-[120px] md:w-[160%] h-[200vw] md:h-[clamp(120px,15vw,220px)] top-[70%] md:top-[68%] left-[60%] md:left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ zIndex: 1 }}
          />

          {/* ── Expanded unclipped canvas covering spawnBand + hover/scatter headroom ── */}
          <div
            ref={particleLayerRef}
            className="absolute pointer-events-none left-[56%] md:left-1/2 top-[56%] md:top-1/2 -translate-x-1/2 -translate-y-1/2 w-[82%] md:w-[170%] h-[215%] md:h-[220%]"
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
            className="absolute inset-0 pointer-events-none select-none flex items-center justify-center translate-x-[2.5%] translate-y-[8%] md:translate-x-0 md:translate-y-0 rotate-90 md:rotate-0 origin-center"
            style={{ zIndex: 0, overflow: "visible" }}
          >
            <div
              ref={nameLayerRef}
              className="w-[80%] md:w-full flex items-center justify-center will-change-transform"
            >
              <div ref={nameGyroRef} className="w-full will-change-transform">
                <NameSVG className="w-full" />
              </div>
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
              height: "52px",
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.16) 42%, rgba(0,0,0,0) 72%)",
              zIndex: 2,
            }}
          />

          {/* ── Person photo ── */}
          <div
            ref={photoLayerRef}
            className="relative w-full will-change-transform"
            style={{ zIndex: 3 }}
          >
            <div ref={photoGyroRef} className="w-full will-change-transform">
              <Image
                src="/shaurya-tiwari.png"
                alt="Shaurya Tiwari - Software & AI/ML Engineer"
                width={1536}
                height={1024}
                className="object-contain relative w-full h-auto translate-y-[80px] md:translate-y-0 scale-[1.08] md:scale-100 origin-bottom"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Subtle seam feather into #about (#f4f3ef warm paper): bottom on mobile, right on PC ── */}
      <div
        aria-hidden="true"
        className="lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-12 md:h-16 bg-gradient-to-b from-transparent via-[#f4f3ef]/35 to-[#f4f3ef] z-[1]"
      />
      <div
        aria-hidden="true"
        className="lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-3 md:h-4 bg-gradient-to-b from-transparent to-[#f4f3ef] z-[4]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent to-[#f4f3ef] z-[4]"
      />

      {/* ── Subtle editorial H1 caption anchored at the bottom of the Hero frame ── */}
      <h1 className="pointer-events-none select-none absolute bottom-3 sm:bottom-3.5 md:bottom-4 inset-x-0 z-[5] px-4 text-center font-code text-[9px] sm:text-[10px] md:text-[10.5px] uppercase tracking-[0.14em] text-black/55 [text-shadow:0_1px_6px_rgba(255,255,255,0.95)] leading-relaxed">
        Shaurya Tiwari · AI &amp; Machine Learning, GenAI &amp; Full-Stack Engineer · Noida, Delhi NCR
      </h1>
    </header>
  )
}
