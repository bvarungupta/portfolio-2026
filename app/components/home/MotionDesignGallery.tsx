"use client"

import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel"

gsap.registerPlugin(ScrollTrigger)

const motionCards: WarpCard[] = [
  {
    title: "Glowing\nText",
    value: "01",
    footer: "Motion Study",
    video: "/motion/glowing_text.mp4",
    glow: "#62bce8",
  },
  {
    title: "Motion\nCards",
    value: "02",
    footer: "Motion Study",
    video: "/motion/motion_cards.mp4",
    glow: "#386bf6",
  },
  {
    title: "Card\nFlip",
    value: "03",
    footer: "Motion Study",
    video: "/motion/Card-Flip.mp4",
    glow: "#d9a8ff",
  },
  {
    title: "Receipt\nReveal",
    value: "04",
    footer: "Motion Study",
    video: "/motion/receipt_new.mp4",
    glow: "#1f9e6f",
  },
  {
    title: "System\nLoop",
    value: "05",
    footer: "Motion Study",
    video: "/motion/1-1.mp4",
    glow: "#ff9f0a",
  },
  {
    title: "Product\nReel",
    value: "06",
    footer: "Motion Study",
    video: "/motion/4-3.mp4",
    glow: "#12b0e8",
  },
  {
    title: "Blackice\nLogo",
    value: "07",
    footer: "Motion Study",
    video: "/motion/blackicelogo.mp4",
    glow: "#111827",
  },
  {
    title: "Halftone\nMotion",
    value: "08",
    footer: "Motion Study",
    video: "/motion/halftone.mp4",
    glow: "#386bf6",
  },
  {
    title: "Logo\nScene",
    value: "09",
    footer: "Motion Study",
    video: "/motion/logoscene.mp4",
    glow: "#ff9f0a",
  },
]

export default function MotionDesignGallery() {
  const headerRef = useRef<HTMLDivElement>(null)
  const motionEl = useRef<HTMLHeadingElement>(null)
  const designEl = useRef<HTMLHeadingElement>(null)
  const lineEl = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const header = headerRef.current
    const motion = motionEl.current
    const design = designEl.current
    const line = lineEl.current
    if (!header || !motion || !design || !line) return

    let tl: gsap.core.Timeline

    const setup = () => {
      const cRect = header.getBoundingClientRect()
      const mRect = motion.getBoundingClientRect()
      const dRect = design.getBoundingClientRect()

      const paddingX = parseFloat(window.getComputedStyle(header).paddingLeft)
      const contentLeft = cRect.left + paddingX
      const contentRight = cRect.right - paddingX

      const motionFinalX = contentLeft - mRect.left
      const designFinalX = contentRight - dRect.width - dRect.left

      gsap.set(line, { scaleX: 0, transformOrigin: "center center", opacity: 0 })

      tl = gsap.timeline({
        defaults: { duration: 1.1, ease: "power3.inOut" },
        scrollTrigger: {
          trigger: header,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })

      tl.to(motion, { x: motionFinalX }, 0)
        .to(line, { scaleX: 1, opacity: 1, ease: "power2.inOut" }, 0)
        .to(design, { x: designFinalX }, 0)
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))

    return () => {
      tl?.kill()
    }
  }, [])

  return (
    <div className="mt-20 md:mt-28">
      {/* Section Header matching other sections */}
      <div ref={headerRef} className="px-6 md:px-10 pb-6 md:pb-12 overflow-hidden">
        <div className="relative">
          <div
            ref={lineEl}
            className="absolute inset-x-0 border-t border-gray-300"
            style={{ top: "50%" }}
          />
          <div className="relative flex items-baseline justify-center gap-2">
            <h2
              ref={motionEl}
              className="relative bg-white pr-3 text-2xl md:text-3xl font-light text-black shrink-0 whitespace-nowrap"
            >
              <span style={{ fontFamily: "ImperialScript, sans-serif", fontSize: "1.5em" }}>M</span>
              <span style={{ fontFamily: "HWCigars, sans-serif" }}>otion</span>
            </h2>
            <h2
              ref={designEl}
              className="relative bg-white pl-3 text-2xl md:text-3xl font-light text-black shrink-0 whitespace-nowrap"
            >
              <span style={{ fontFamily: "ImperialScript, sans-serif", fontSize: "1.5em" }}>D</span>
              <span style={{ fontFamily: "HWCigars, sans-serif" }}>esign</span>
            </h2>
          </div>
        </div>
        <p
          className="w-full max-w-none text-center text-sm md:text-base text-gray-600 font-light leading-relaxed mt-3 md:mt-4 px-0"
          style={{ fontFamily: 'FunnelDisplay, sans-serif', fontWeight: 300 }}
        >
          Animations and micro-interactions from across my work. The details that make a product feel alive.
        </p>
      </div>

      {/* 3D Warp Carousel edge-to-edge without card flipping */}
      <div className="relative w-screen left-1/2 -translate-x-1/2 mt-0 md:mt-2 h-[185px] sm:h-[275px] md:h-[420px]">
        <WarpCarousel
          cards={motionCards}
          background="#ffffff"
          showGlow={false}
          autoplay={true}
          pauseOnHover={true}
          interval={4.5}
          step={1}
          warp={0.9}
          ariaLabel="Motion design showcase"
          style={{ minHeight: 185 }}
        />
      </div>
    </div>
  )
}
