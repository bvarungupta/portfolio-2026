"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Reveal } from "cube-motion/react"
import { Geist_Mono } from "next/font/google"
import ProcessRevealFigure from "./ProcessRevealFigure"

gsap.registerPlugin(ScrollTrigger)

const geistMono = Geist_Mono({ subsets: ["latin"] })

const processSteps = [
  {
    step: "01",
    dots: 1,
    title: "Research",
    copy: "I start by understanding the problem before designing the solution. I spend time on user research, user interviews, surveys, and competitive analysis to understand the people, context, and constraints behind the problem.",
    name: "research",
    bw: "/images/design-process/research-bw.webp",
    color: "/images/design-process/research-color.webp",
    dither: "/images/design-process/research-dither.webp",
    width: 2748,
    height: 1932,
  },
  {
    step: "03",
    dots: 2,
    title: "Design",
    copy: "With the direction clear, I move into design. I explore concepts, structure the experience, and refine the visual system across typography, color, components, and interaction, taking everything through high-fidelity design, prototyping, and developer handoff.",
    name: "design",
    bw: "/images/design-process/design-bw.webp",
    color: "/images/design-process/design-color.webp",
    dither: "/images/design-process/design-dither.webp",
    width: 2748,
    height: 1932,
  },
  {
    step: "04",
    dots: 3,
    title: "Build",
    copy: "I take the final designs into production, working closely with developers through implementation, QA, and launch. I handle the handoff, resolve edge cases, and make sure the finished product stays true to the design while working as it should.",
    name: "build",
    bw: "/images/design-process/build-bw.webp",
    color: "/images/design-process/build-dither.webp",
    dither: undefined,
    width: 2750,
    height: 1930,
  },
]

function ProcessCard({ item }: { item: (typeof processSteps)[number] }) {
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={cardRef}
      className="group relative bg-white border border-gray-300 rounded-none flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-gray-500 hover:shadow-md"
    >
      {/* Dot indicator bar */}
      <div className="px-3 md:px-5 py-2 border-b border-gray-300 bg-white flex items-center gap-1.5 min-h-[32px]">
        {Array.from({ length: item.dots }).map((_, i) => (
          <span key={i} className="w-2 h-2 rounded-full bg-gray-500 inline-block" />
        ))}
      </div>

      {/* Card text content */}
      <div className="px-3 pt-5 md:px-5 md:pt-6 flex flex-col flex-1">
        <div className={`${geistMono.className} text-base md:text-lg text-gray-500 font-normal mb-2 tracking-tight`}>
          {item.step}
        </div>

        <h3
          className="text-2xl md:text-3xl font-medium tracking-tight text-black mb-2 md:mb-2.5"
          style={{ fontFamily: "FunnelDisplay, sans-serif" }}
        >
          {item.title}
        </h3>

        <p
          className="text-sm md:text-base text-gray-500 font-light leading-relaxed mb-4 md:mb-6 w-full max-w-none"
          style={{ fontFamily: "FunnelDisplay, sans-serif", fontWeight: 300 }}
        >
          {item.copy}
        </p>
      </div>

      {/* Dedicated illustration container grounded directly against the card's bottom border (increased by 0.25x) */}
      <div className="w-full flex justify-center items-end mt-auto px-0 sm:px-1 md:px-2 leading-none select-none -mb-1.5 md:-mb-2">
        <div className="w-full max-w-[425px] md:max-w-[475px] flex items-end justify-center">
          <ProcessRevealFigure
            name={item.name}
            src={item.bw}
            paintedSrc={item.color}
            mobileSrc={item.dither}
            alt={`${item.title} illustration`}
            width={item.width}
            height={item.height}
            cardRef={cardRef}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </div>
    </div>
  )
}

export default function DesignProcessGallery() {
  const headerRef = useRef<HTMLDivElement>(null)
  const designEl = useRef<HTMLHeadingElement>(null)
  const processEl = useRef<HTMLHeadingElement>(null)
  const lineEl = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const header = headerRef.current
    const design = designEl.current
    const proc = processEl.current
    const line = lineEl.current
    if (!header || !design || !proc || !line) return

    let tl: gsap.core.Timeline
    let cancelled = false

    const setup = () => {
      if (cancelled) return
      const cRect = header.getBoundingClientRect()
      const dRect = design.getBoundingClientRect()
      const pRect = proc.getBoundingClientRect()

      const paddingX = parseFloat(window.getComputedStyle(header).paddingLeft)
      const contentLeft = cRect.left + paddingX
      const contentRight = cRect.right - paddingX

      const designFinalX = contentLeft - dRect.left
      const processFinalX = contentRight - pRect.width - pRect.left

      gsap.set(line, { scaleX: 0, transformOrigin: "center center", opacity: 0 })

      tl = gsap.timeline({
        defaults: { duration: 1.1, ease: "power3.inOut" },
        scrollTrigger: {
          trigger: header,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })

      tl.to(design, { x: designFinalX }, 0)
        .to(line, { scaleX: 1, opacity: 1, ease: "power2.inOut" }, 0)
        .to(proc, { x: processFinalX }, 0)

      ScrollTrigger.refresh()
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))

    return () => {
      cancelled = true
      tl?.kill()
    }
  }, [])

  return (
    <div className="mt-20 md:mt-28">
      {/* ── Section Header ── */}
      <div ref={headerRef} className="px-6 md:px-10 pb-8 md:pb-12 overflow-hidden">
        <div className="relative">
          <div
            ref={lineEl}
            className="absolute inset-x-0 border-t border-gray-300"
            style={{ top: "50%" }}
          />
          <div className="relative flex items-baseline justify-center gap-2">
            <h2
              ref={designEl}
              className="relative bg-white pr-3 text-2xl md:text-3xl font-light text-black shrink-0 whitespace-nowrap"
            >
              <span style={{ fontFamily: "VarunCapsSans, sans-serif", fontSize: "1.5em" }}>D</span>
              <span style={{ fontFamily: "SatishSans, sans-serif" }}>esign</span>
            </h2>
            <h2
              ref={processEl}
              className="relative bg-white pl-3 text-2xl md:text-3xl font-light text-black shrink-0 whitespace-nowrap"
            >
              <span style={{ fontFamily: "VarunCapsSans, sans-serif", fontSize: "1.5em" }}>P</span>
              <span style={{ fontFamily: "SatishSans, sans-serif" }}>rocess</span>
            </h2>
          </div>
        </div>
        <p
          className="w-full max-w-none text-center text-sm md:text-base text-gray-600 font-light leading-relaxed mt-3 md:mt-4 px-0"
          style={{ fontFamily: "FunnelDisplay, sans-serif", fontWeight: 300 }}
        >
          How I approach problem solving — from understanding the problem to defining the strategy and building the solution.
        </p>
      </div>

      {/* ── 3 Cards Grid (negative-margin breakout on desktop) ── */}
      <Reveal as="div" targets="children" stagger={200} className="grid grid-cols-1 md:grid-cols-3 gap-5 mx-0 md:-mx-28 lg:-mx-44 xl:-mx-56 px-0 mt-6">
        {processSteps.map((item) => (
          <ProcessCard key={item.step} item={item} />
        ))}
      </Reveal>
    </div>
  )
}
