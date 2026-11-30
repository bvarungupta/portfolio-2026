"use client"

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AngelRevealFigure from './AngelRevealFigure'

gsap.registerPlugin(ScrollTrigger)

// Config mirrors ABHAY / TEJAS in page.tsx
const ABHAY = {
  bw: '/images/HomeImages/left-angel-bw.webp',
  color: '/images/HomeImages/left-angel-color.webp',
  width: 640,
  height: 426,
}

const TEJAS = {
  bw: '/images/HomeImages/Right-angel-bw1.webp',
  color: '/images/HomeImages/Right-angel-color.webp',
  width: 550,
  height: 550,
}

export default function ParallaxImages() {
  const abhayDesktop = useRef<HTMLDivElement>(null)
  const tejasDesktop = useRef<HTMLDivElement>(null)
  const abhayMobile = useRef<HTMLDivElement>(null)
  const tejasMobile = useRef<HTMLDivElement>(null)
  const [entranceReady, setEntranceReady] = useState(false)

  // Wait for Preloader / transition to finish before gliding angels in
  useEffect(() => {
    let triggered = false
    const onDone = () => {
      if (triggered) return
      triggered = true
      setEntranceReady(true)
    }

    window.addEventListener('page-transition-complete', onDone)
    window.addEventListener('preloader-complete', onDone)
    window.addEventListener('welcome-finished', onDone)

    const preloaderDone =
      typeof window !== 'undefined' &&
      sessionStorage.getItem('portfolio-preloader-shown') === 'true'

    if (preloaderDone) {
      onDone()
      return
    }

    const timer = setTimeout(onDone, 1800)

    return () => {
      window.removeEventListener('page-transition-complete', onDone)
      window.removeEventListener('preloader-complete', onDone)
      window.removeEventListener('welcome-finished', onDone)
      clearTimeout(timer)
    }
  }, [])

  // X-axis slide-in + focus pull synced with HeroContent text animation
  useEffect(() => {
    if (!entranceReady) return
    const leftEls = Array.from(document.querySelectorAll<HTMLElement>('[data-angel-glide="left"]'))
    const rightEls = Array.from(document.querySelectorAll<HTMLElement>('[data-angel-glide="right"]'))
    if (leftEls.length === 0 && rightEls.length === 0) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      gsap.set([...leftEls, ...rightEls], { opacity: 1, x: 0, filter: 'none' })
      return
    }

    const tl = gsap.timeline({ defaults: { duration: 0.65, ease: 'power2.out' } })
    if (leftEls.length > 0) {
      tl.fromTo(
        leftEls,
        { opacity: 0, x: -70, filter: 'blur(6px)' },
        { opacity: 1, x: 0, filter: 'blur(0px)' },
        0.06
      )
    }
    if (rightEls.length > 0) {
      tl.fromTo(
        rightEls,
        { opacity: 0, x: 70, filter: 'blur(6px)' },
        { opacity: 1, x: 0, filter: 'blur(0px)' },
        0.14
      )
    }

    return () => {
      tl.kill()
    }
  }, [entranceReady])

  // Clean up any leftover dev tuning storage
  useEffect(() => {
    try {
      localStorage.removeItem('hero-angel-tuning-dev')
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      }

      // Desktop: drift down + slide outward
      gsap.to(abhayDesktop.current, {
        y: () => window.innerHeight * 0.35,
        x: () => -window.innerWidth * 0.25,
        ease: 'none',
        scrollTrigger: st,
      })
      gsap.to(tejasDesktop.current, {
        y: () => window.innerHeight * 0.25,
        x: () => window.innerWidth * 0.25,
        ease: 'none',
        scrollTrigger: st,
      })

      // Mobile: slide off-screen to clear room for content
      const mobileScrollST = {
        trigger: document.body,
        start: 'top top',
        end: '25% top',
        scrub: 0.5,
      }
      gsap.to(abhayMobile.current, {
        x: () => -window.innerWidth * 0.6,
        opacity: 0,
        ease: 'none',
        scrollTrigger: mobileScrollST,
      })
      gsap.to(tejasMobile.current, {
        x: () => window.innerWidth * 0.6,
        opacity: 0,
        ease: 'none',
        scrollTrigger: mobileScrollST,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ── Desktop — full-width viewport-aligned container ────────────────── */}
      <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-screen h-full pointer-events-none overflow-visible">
        {/* Left Angel (Desktop) - Full original size restored, intimate nearest framing */}
        <div
          ref={abhayDesktop}
          data-hero-angel="left"
          className="absolute h-auto pointer-events-none"
          style={{
            width: 'clamp(380px, 32.4vw, 640px)',
            left: 'clamp(-35px, 1.5vw - 10px, 15px)',
            top: '7.5%',
            zIndex: 2,
          }}
        >
          <div data-angel-glide="left" style={{ opacity: 0, willChange: 'transform, opacity, filter' }}>
            <div
              style={{
                transform: 'rotate(-12deg) scale(1.575)',
                transformOrigin: 'center center',
              }}
            >
              <AngelRevealFigure
                name="left"
                src={ABHAY.bw}
                paintedSrc={ABHAY.color}
                alt="Abhay - Client Collaboration"
                width={ABHAY.width}
                height={ABHAY.height}
                priority
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 50vw, 640px"
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </div>

        {/* Right Angel (Desktop) - Full original size restored, nearest & closest without overlap */}
        <div
          ref={tejasDesktop}
          data-hero-angel="right"
          className="absolute h-auto pointer-events-none"
          style={{
            width: 'clamp(324px, 27.9vw, 550px)',
            right: 'clamp(15px, 2vw, 35px)',
            top: '62%',
            zIndex: 2,
          }}
        >
          <div data-angel-glide="right" style={{ opacity: 0, willChange: 'transform, opacity, filter' }}>
            <div
              style={{
                transform: 'rotate(-32deg) scale(1.5)',
                transformOrigin: 'center center',
              }}
            >
              <AngelRevealFigure
                name="right"
                src={TEJAS.bw}
                paintedSrc={TEJAS.color}
                alt="Tejas - Client Collaboration"
                width={TEJAS.width}
                height={TEJAS.height}
                loading="eager"
                fetchPriority="low"
                sizes="(max-width: 1024px) 50vw, 550px"
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile — fixed to viewport, no container clipping ───────────────── */}
      {/* Left Angel (Mobile) */}
      <div
        ref={abhayMobile}
        data-hero-angel="left"
        className="fixed block md:hidden pointer-events-none"
        style={{
          width: 282,
          left: -135,
          top: '13.5vh',
          zIndex: 2,
        }}
      >
        <div data-angel-glide="left" style={{ opacity: 0, willChange: 'transform, opacity, filter' }}>
          <div
            style={{
              transform: 'rotate(-2deg) scale(1.26)',
              transformOrigin: 'center center',
            }}
          >
            <AngelRevealFigure
              name="left"
              src={ABHAY.bw}
              paintedSrc={ABHAY.color}
              alt="Abhay - Client Collaboration"
              width={270}
              height={180}
              priority
              loading="eager"
              fetchPriority="high"
              sizes="270px"
              wave={true}
              className="w-full h-auto object-contain block"
            />
          </div>
        </div>
      </div>

      {/* Right Angel (Mobile) */}
      <div
        ref={tejasMobile}
        data-hero-angel="right"
        className="fixed block md:hidden pointer-events-none"
        style={{
          width: 236,
          right: -70,
          top: '70.5vh',
          zIndex: 2,
        }}
      >
        <div data-angel-glide="right" style={{ opacity: 0, willChange: 'transform, opacity, filter' }}>
          <div
            style={{
              transform: 'rotate(-20deg) scale(1.2)',
              transformOrigin: 'center center',
            }}
          >
            <AngelRevealFigure
              name="right"
              src={TEJAS.bw}
              paintedSrc={TEJAS.color}
              alt="Tejas - Client Collaboration"
              width={236}
              height={236}
              loading="eager"
              fetchPriority="low"
              sizes="236px"
              wave={true}
              className="w-full h-auto object-contain block"
            />
          </div>
        </div>
      </div>
    </>
  )
}
