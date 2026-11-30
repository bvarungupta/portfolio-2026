"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import SplitType from "split-type"

export default function HeroContent() {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let triggered = false
    const onDone = () => {
      if (triggered) return
      triggered = true
      setReady(true)
    }

    window.addEventListener("page-transition-complete", onDone)
    window.addEventListener("preloader-complete", onDone)
    window.addEventListener("welcome-finished", onDone)

    const preloaderDone =
      typeof window !== "undefined" &&
      sessionStorage.getItem("portfolio-preloader-shown") === "true"

    if (preloaderDone) {
      onDone()
      return
    }

    const timer = setTimeout(onDone, 1800)

    return () => {
      window.removeEventListener("page-transition-complete", onDone)
      window.removeEventListener("preloader-complete", onDone)
      window.removeEventListener("welcome-finished", onDone)
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const container = containerRef.current
    const heading = headingRef.current
    const tagline = taglineRef.current
    if (!container || !heading || !tagline) return

    let split: SplitType | null = null
    let tl: gsap.core.Timeline | null = null
    let cancelled = false

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const run = async () => {
      if (typeof document !== "undefined" && document.fonts) {
        try {
          await document.fonts.ready
        } catch {
          // ignore font readiness errors
        }
      }
      if (cancelled) return

      const nameWords = Array.from(
        heading.querySelectorAll<HTMLElement>("[data-hero-word]")
      )
      split = new SplitType(tagline, {
        types: "words",
        wordClass: "hero-blur-word",
      })
      const taglineWords = split.words ?? []

      const emailEl = document.querySelector<HTMLElement>('[data-hero-element="email"]')

      if (reducedMotion) {
        gsap.set(logoRef.current, { opacity: 0.5, filter: "none", y: 0 })
        gsap.set(nameWords, { opacity: 1, filter: "none", y: 0 })
        gsap.set(taglineWords, { opacity: 1, filter: "none", y: 0 })
        gsap.set(tagline, { opacity: 1 })
        if (emailEl) gsap.set(emailEl, { opacity: 1, filter: "none", y: 0 })
        return
      }

      taglineWords.forEach((w) => {
        w.style.display = "inline-block"
        w.style.willChange = "filter, opacity, transform"
      })
      nameWords.forEach((w) => {
        w.style.display = "inline-block"
        w.style.willChange = "filter, opacity, transform"
      })

      // Hide split words BEFORE revealing the parent <p> so there is never a flash/double-appear
      gsap.set(taglineWords, { opacity: 0, filter: "blur(6px)", y: 8 })
      gsap.set(tagline, { opacity: 1 })

      tl = gsap.timeline({ defaults: { ease: "power2.out" } })

      if (logoRef.current) {
        tl.fromTo(
          logoRef.current,
          { opacity: 0, filter: "blur(8px)", y: 10 },
          { opacity: 0.5, filter: "blur(0px)", y: 0, duration: 0.5 },
          0
        )
      }

      if (nameWords.length > 0) {
        tl.fromTo(
          nameWords,
          { opacity: 0, filter: "blur(12px)", y: 14 },
          { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.65, stagger: 0.12 },
          0.06
        )
      }

      if (taglineWords.length > 0) {
        tl.to(
          taglineWords,
          { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.45, stagger: 0.032 },
          0.2
        )
      }

      if (emailEl) {
        tl.fromTo(
          emailEl,
          { opacity: 0, y: 26, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55 },
          0.22
        )
      }
    }

    run()

    return () => {
      cancelled = true
      tl?.kill()
      split?.revert()
    }
  }, [ready])

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center gap-6 -translate-y-9 md:translate-y-0"
      style={{ zIndex: 5 }}
    >
      <Image
        ref={logoRef}
        id="hero-logo-outline"
        src="/images/common/vg-outline.svg"
        alt="Varun Gupta Portfolio Logo"
        width={48}
        height={48}
        style={{ marginBottom: "70px", opacity: 0 }}
      />
      <h1
        ref={headingRef}
        data-hero-element="heading"
        className="text-4xl md:text-5xl tracking-tight text-black"
      >
        <span data-hero-word style={{ opacity: 0 }}>
          <span style={{ fontFamily: "VarunCapsSans, sans-serif", fontSize: "1.5em" }}>V</span>
          <span style={{ fontFamily: "SatishSans, sans-serif", marginLeft: "4px" }}>arun</span>
        </span>{" "}
        <span data-hero-word style={{ opacity: 0 }}>
          <span style={{ fontFamily: "VarunCapsSans, sans-serif", fontSize: "1.5em" }}>G</span>
          <span style={{ fontFamily: "SatishSans, sans-serif", marginLeft: "4px" }}>upta</span>
        </span>
      </h1>
      <p
        ref={taglineRef}
        data-hero-element="tagline"
        className="text-sm md:text-base text-gray-600 leading-relaxed max-w-md"
        style={{ fontFamily: "FunnelDisplay, sans-serif", fontWeight: "300", opacity: 0 }}
      >
        I design what early-stage startups need to exist. Brand, product, and system. From first brief to live product.
      </p>
    </div>
  )
}
