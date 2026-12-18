"use client"

import Link from 'next/link'
import Image from 'next/image'
import { Reveal } from 'cube-motion/react'
import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ViewMoreWorkSection from './ViewMoreWorkSection'
import { useWorkTransition, hasMatchingHeroImage } from '@/app/components/layout/WorkSharedTransition'

gsap.registerPlugin(ScrollTrigger)

const works = [
  {
    num: '01',
    title: 'Jio Tesseract',
    description: "Designed the full landing page experience for India's first consumer MR glasses. End to end — from user research and moodboarding to final visual design and handoff.",
    image: '/images/WorkImages/jio/thumbnail.webp',
    video: '/video-thumbnails/jio_video_thumbnail.mp4',
    href: '/works/jio',
    year: '2025',
    category: 'Consumer Hardware · MR',
    available: true,
    featured: true,
    accent: '#0F3CC9',
  },
  {
    num: '02',
    title: 'Sol',
    description: "A premium health and fitness tracking app that reads your body's natural rhythms to tell you what to do, when to do it, and how hard to push.",
    image: '/images/WorkImages/Sol/thumb_short.png',
    heroImage: '/images/WorkImages/Sol/main_thumb.png',
    video: '/video-thumbnails/sol_video_mockup.mp4',
    href: '/works/sol',
    year: '2026',
    category: 'Health & Fitness · iOS',
    available: true,
    featured: true,
    accent: '#FF9F0A',
  },
  {
    num: '03',
    title: 'Smart Nation',
    description: 'Brand, product, and motion design for a smart home IoT startup. 280+ units installed across 40+ spaces. Shipped in 3 months.',
    image: '/images/WorkImages/smartNationImages/SN-thumb.webp',
    heroImage: '/images/WorkImages/smartNationImages/SNN.png',
    href: '/works/smartNation',
    year: '2025',
    category: 'Smart Home IoT · Brand & Product',
    available: true,
    featured: false,
    accent: '#386BF6',
  },
  {
    num: '04',
    title: 'Blume Health',
    description: 'Designed V1 of a SaaS that puts solo physicians on 40+ patient platforms from one profile. $350+ MRR within weeks of launch. Shipped in 3 weeks.',
    image: '/images/WorkImages/blumeHealthImages/BM-thumnail.webp',
    heroImage: '/images/WorkImages/blumeHealthImages/bh-01.png',
    href: '/works/blumeHealth',
    year: '2025',
    category: 'HealthTech SaaS · Web',
    available: true,
    featured: false,
    accent: '#1F9E6F',
  },
  {
    num: '05',
    title: 'SkinSage',
    description: 'Designed the full product for a personalised skincare app: skin assessment, dermatologist consultation, and AI routine builder. 73% day-7 retention.',
    image: '/images/WorkImages/skinSageImages/SS-thumnail-1.webp',
    heroImage: '/images/WorkImages/skinSageImages/SS-01B.png',
    href: '/works/skinSage',
    year: '2025',
    category: 'Skincare & AI · Mobile',
    available: true,
    featured: false,
    accent: '#3098FF',
  },
  {
    num: '06',
    title: 'SkillRadius',
    description: 'Designed the full product for a job-skill learning platform: courses, video lessons, notes, quizzes, and dashboard. Zero to V1, end to end.',
    image: '/images/WorkImages/skillradius/SR-thumnail.webp',
    heroImage: '/images/WorkImages/skillradius/SR-01.png',
    href: '/works/skillRadius',
    year: '2025',
    category: 'EdTech · Web & Product',
    available: true,
    featured: false,
    accent: '#4E6CFF',
  },
]

// Corner plus marker
const Plus = ({
  h,
  v = 'bottom',
  active = false,
  accent,
}: {
  h: 'left' | 'right'
  v?: 'top' | 'bottom'
  active?: boolean
  accent?: string
}) => (
  <span
    className="absolute select-none pointer-events-none transition-all duration-300 ease-out"
    style={{
      [h]: 0,
      [v]: 0,
      transform: `translate(${h === 'left' ? '-50%' : '50%'}, ${v === 'top' ? '-50%' : '50%'}) rotate(${active ? '45deg' : '0deg'})`,
      fontFamily: 'monospace',
      fontSize: '13px',
      lineHeight: 1,
      color: active ? (accent ?? '#111827') : '#9ca3af',
      zIndex: 10,
    }}
  >+</span>
)

export default function WorkGallery({ limit, showViewMore, featuredOnly = false }: { limit?: number; showViewMore?: boolean; featuredOnly?: boolean } = {}) {
  const headerRef  = useRef<HTMLDivElement>(null)
  const selectedEl = useRef<HTMLHeadingElement>(null)
  const worksEl    = useRef<HTMLHeadingElement>(null)
  const lineEl     = useRef<HTMLDivElement>(null)
  const branchContainerRef = useRef<HTMLDivElement>(null)
  const [hoveredCta, setHoveredCta] = useState<string | null>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})

  // Pause work card videos when scrolled offscreen to save GPU/battery
  useEffect(() => {
    const videos = Object.values(videoRefs.current).filter(Boolean) as HTMLVideoElement[]
    if (!videos.length || typeof IntersectionObserver === 'undefined') return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target as HTMLVideoElement
          if (entry.isIntersecting) {
            if (vid.paused) vid.play().catch(() => {})
          } else {
            if (!vid.paused) vid.pause()
          }
        })
      },
      { rootMargin: '250px' }
    )

    videos.forEach((v) => io.observe(v))
    return () => io.disconnect()
  }, [featuredOnly, limit])
  const { startWorkTransition } = useWorkTransition()

  const handleWorkNavigate = (e: React.MouseEvent, work: typeof works[0], triggerEl: HTMLElement | null) => {
    if (!work.available || !work.href) return
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return

    // Condition: ONLY intercept for morph animation if thumbnail and destination hero cover image are identical!
    const canMorph = hasMatchingHeroImage(work.href, work.image, work.heroImage)
    if (!canMorph) {
      // Normal instantaneous Next.js Link routing
      return
    }

    e.preventDefault()

    const card = triggerEl?.closest('[data-work-card]') as HTMLElement | null
    const imgEl = card?.querySelector<HTMLElement>('[data-card-image]') || triggerEl
    startWorkTransition({
      imageSrc: work.image,
      heroImageSrc: work.heroImage,
      title: work.title,
      targetHref: work.href,
      sourceElement: imgEl,
    })
  }

  // Parallax + tilt for all branches via data attributes
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      const tilt = Math.min(y * 0.015, 8)
      const els = branchContainerRef.current?.querySelectorAll<HTMLImageElement>('[data-branch]')
      els?.forEach(el => {
        const speed   = parseFloat(el.dataset.speed  ?? '0.1')
        const baseRot = parseFloat(el.dataset.rot    ?? '-25')
        const tiltDir = parseFloat(el.dataset.tiltdir ?? '1')
        const flip    = el.dataset.flip === 'true'
        const dy = -(y * speed)
        const rot = baseRot + tiltDir * tilt
        el.style.transform = flip
          ? `translateY(${dy}px) scaleX(-1) rotate(${rot}deg)`
          : `translateY(${dy}px) rotate(${rot}deg)`
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const header   = headerRef.current
    const selected = selectedEl.current
    const worksH   = worksEl.current
    const line     = lineEl.current
    if (!header || !selected || !worksH || !line) return

    let tl: gsap.core.Timeline

    const setup = () => {
      // Words are centered via CSS (justify-center) — this IS the initial state.
      // We calculate where they need to animate TO (left edge / right edge of content area).
      const cRect = header.getBoundingClientRect()
      const sRect = selected.getBoundingClientRect()
      const wRect = worksH.getBoundingClientRect()

      // line uses inset-x-0 on the inner wrapper (header minus its padding)
      const paddingX    = parseFloat(window.getComputedStyle(header).paddingLeft)
      const contentLeft  = cRect.left  + paddingX
      const contentRight = cRect.right - paddingX

      // How far each word moves from its centered position to the edge
      const selectedFinalX = contentLeft - sRect.left               // negative → moves left
      const worksFinalX    = (contentRight - wRect.width) - wRect.left  // positive → moves right

      // Hide line at start
      gsap.set(line, { scaleX: 0, transformOrigin: 'center center', opacity: 0 })

      // One-shot animation triggered when section enters view.
      // toggleActions: play forward on enter, reverse on leave-back.
      tl = gsap.timeline({
        defaults: { duration: 1.1, ease: 'power3.inOut' },
        scrollTrigger: {
          trigger: header,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })

      tl.to(selected, { x: selectedFinalX }, 0)
        .to(line,     { scaleX: 1, opacity: 1, ease: 'power2.inOut' }, 0)
        .to(worksH,   { x: worksFinalX }, 0)
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))

    return () => { tl?.kill() }
  }, [])

  // Window parallax on work card images
  useEffect(() => {
    const root = branchContainerRef.current
    if (!root) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = root.querySelectorAll<HTMLElement>('[data-work-card]')
      cards.forEach((card) => {
        const inner = card.querySelector<HTMLElement>('[data-card-parallax]')
        if (!inner) return
        gsap.fromTo(
          inner,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'center center',
              scrub: true,
            },
          }
        )
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <div>

      {/* ── Section header ──────────────────────────────────────── */}
      <div
        ref={headerRef}
        className="pt-12 md:pt-0 px-6 md:px-10 pb-8 md:pb-12 overflow-hidden"
      >
        {/* Inner wrapper: height = text height only, so top:50% = text midline */}
        <div className="relative">
          {/* Line: spans between the separated words, vertically centred with the text */}
          <div
            ref={lineEl}
            className="absolute inset-x-0 border-t border-gray-300"
            style={{
              top: '50%',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, transparent 12%, black 16%, black 84%, transparent 88%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, transparent 12%, black 16%, black 84%, transparent 88%, transparent 100%)',
            }}
          />

          {/* Words: start naturally centered side-by-side */}
          <div className="relative flex items-baseline justify-center gap-2">
            <h2
              ref={selectedEl}
              className="relative pr-3 text-2xl md:text-3xl font-light text-black shrink-0 whitespace-nowrap"
            >
              <span style={{ fontFamily: 'ImperialScript, sans-serif', fontSize: '1.5em' }}>S</span><span style={{ fontFamily: 'HWCigars, sans-serif' }}>elected</span>
            </h2>
            <h2
              ref={worksEl}
              className="relative pl-3 text-2xl md:text-3xl font-light text-black shrink-0 whitespace-nowrap"
            >
              <span style={{ fontFamily: 'ImperialScript, sans-serif', fontSize: '1.5em' }}>W</span><span style={{ fontFamily: 'HWCigars, sans-serif' }}>orks</span>
            </h2>
          </div>
        </div>
      </div>

      {/* ── Works list ─────────────────────────────────────── */}
      <div className="relative" ref={branchContainerRef}>

        {/* Left branches */}
        <img data-branch data-speed="0.18" data-rot="-25" data-tiltdir="-1" data-flip="true"
          src="/images/HomeImages/branch.svg" aria-hidden="true"
          className="hidden md:block absolute pointer-events-none select-none"
          style={{ width: 'auto', height: '460px', top: '5%',  left: 'calc(50% - 50vw - 35px)', transform: 'translateY(0px) scaleX(-1) rotate(-25deg)', filter: 'brightness(0) opacity(0.13)' }}
        />
        <img data-branch data-speed="0.13" data-rot="-20" data-tiltdir="-1" data-flip="true"
          src="/images/HomeImages/branch.svg" aria-hidden="true"
          className="hidden md:block absolute pointer-events-none select-none"
          style={{ width: 'auto', height: '420px', top: '38%', left: 'calc(50% - 50vw - 45px)', transform: 'translateY(0px) scaleX(-1) rotate(-20deg)', filter: 'brightness(0) opacity(0.11)' }}
        />
        <img data-branch data-speed="0.20" data-rot="-28" data-tiltdir="-1" data-flip="true"
          src="/images/HomeImages/branch.svg" aria-hidden="true"
          className="hidden md:block absolute pointer-events-none select-none"
          style={{ width: 'auto', height: '400px', top: '72%', left: 'calc(50% - 50vw - 30px)', transform: 'translateY(0px) scaleX(-1) rotate(-28deg)', filter: 'brightness(0) opacity(0.10)' }}
        />

        {/* Right branches */}
        <img data-branch data-speed="0.09" data-rot="-25" data-tiltdir="1" data-flip="false"
          src="/images/HomeImages/branch.svg" aria-hidden="true"
          className="hidden md:block absolute pointer-events-none select-none"
          style={{ width: 'auto', height: '430px', top: '20%', right: 'calc(50% - 50vw - 30px)', transform: 'translateY(0px) rotate(-25deg)', filter: 'brightness(0) opacity(0.11)' }}
        />
        <img data-branch data-speed="0.15" data-rot="-22" data-tiltdir="1" data-flip="false"
          src="/images/HomeImages/branch.svg" aria-hidden="true"
          className="hidden md:block absolute pointer-events-none select-none"
          style={{ width: 'auto', height: '450px', top: '55%', right: 'calc(50% - 50vw - 40px)', transform: 'translateY(0px) rotate(-22deg)', filter: 'brightness(0) opacity(0.12)' }}
        />
        <img data-branch data-speed="0.11" data-rot="-18" data-tiltdir="1" data-flip="false"
          src="/images/HomeImages/branch.svg" aria-hidden="true"
          className="hidden md:block absolute pointer-events-none select-none"
          style={{ width: 'auto', height: '390px', top: '85%', right: 'calc(50% - 50vw - 25px)', transform: 'translateY(0px) rotate(-18deg)', filter: 'brightness(0) opacity(0.10)' }}
        />

      <Reveal
        as="div"
        targets="children"
        stagger={200}
        className={
          featuredOnly
            ? "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
            : "max-w-2xl mx-auto flex flex-col gap-8 md:gap-12"
        }
      >
        {(() => {
          const displayWorks = featuredOnly ? works.filter(w => w.featured) : works
          return (limit ? displayWorks.slice(0, limit) : displayWorks)
        })().map((work) => (
          <div
            key={work.num}
            data-work-card
            onMouseEnter={() => setHoveredCta(work.num)}
            onMouseLeave={() => setHoveredCta(null)}
            className="relative border flex flex-col transition-colors duration-300 ease-out"
            style={{
              borderColor: hoveredCta === work.num ? work.accent : '#e5e7eb',
            }}
          >
            {/* Corner plus markers */}
            <Plus h="left"  v="top"    active={hoveredCta === work.num} accent={work.accent} />
            <Plus h="right" v="top"    active={hoveredCta === work.num} accent={work.accent} />
            <Plus h="left"  v="bottom" active={hoveredCta === work.num} accent={work.accent} />
            <Plus h="right" v="bottom" active={hoveredCta === work.num} accent={work.accent} />

            {/* Info — below thumbnail */}
            <div className="p-5 md:p-6 flex flex-col justify-between flex-1 order-2">
              <div>
                <h3
                  className="text-xl md:text-2xl font-light text-black mb-2.5"
                  style={{ fontFamily: 'HWCigars, sans-serif' }}
                >
                  {work.title}
                </h3>
                <p
                  className="text-sm text-gray-600 leading-relaxed max-w-lg"
                  style={{ fontFamily: 'FunnelDisplay, sans-serif' }}
                >
                  {work.description}
                </p>
              </div>

              <div className="mt-5 md:mt-6 flex items-end justify-between">
                <span
                  className="text-xs text-gray-600"
                  style={{ fontFamily: 'FunnelDisplay, sans-serif' }}
                >
                  {work.category ?? work.year}
                </span>
                {work.available && work.href && (
                  <Link
                    href={work.href}
                    onClick={(e) => handleWorkNavigate(e, work, e.currentTarget)}
                    className="px-4 py-2 border text-xs shrink-0 flex items-center gap-2 transition-all duration-200"
                    style={{
                      fontFamily: 'FunnelDisplay, sans-serif',
                      borderColor: hoveredCta === work.num ? work.accent : '#111827',
                      background: hoveredCta === work.num ? work.accent : 'transparent',
                      color: hoveredCta === work.num 
                        ? (['#FF9F0A', '#386BF6', '#1F9E6F', '#3098FF', '#4E6CFF'].includes(work.accent) ? '#111827' : '#ffffff') 
                        : '#111827'
                    }}
                  >
                    View Work
                    <svg xmlns="http://www.w3.org/2000/svg" height="14px" viewBox="0 -960 960 960" width="14px" fill="currentColor">
                      <path d="M251.77-254.23 210-296l393.62-394H245.77v-60h460v460h-60v-357.85l-394 393.62Z"/>
                    </svg>
                  </Link>
                )}
              </div>
            </div>

            {/* Thumbnail — top */}
            <Link
              href={work.href ?? '#'}
              data-card-image
              onClick={(e) => handleWorkNavigate(e, work, e.currentTarget)}
              className="relative overflow-hidden order-1 aspect-[16/10] block bg-gray-100"
            >
              {(work.video || work.image) && (
                <div
                  data-card-parallax
                  className="absolute inset-0 origin-top will-change-transform"
                >
                  {work.video ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[work.num] = el
                      }}
                      src={work.video}
                      poster={work.image}
                      aria-label={work.title}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className={`w-full h-full object-cover pointer-events-none select-none${work.available ? '' : ' blur-sm brightness-75'}`}
                    />
                  ) : (
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 1024px"
                      className={`object-cover ${work.title === 'Jio Tesseract' ? 'object-left' : 'object-center'}${work.available ? '' : ' blur-sm brightness-75'}`}
                    />
                  )}
                </div>
              )}
              {!work.available && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="text-gray-600 text-xs tracking-widest uppercase"
                    style={{ fontFamily: 'FunnelDisplay, sans-serif' }}
                  >
                    Posting soon
                  </span>
                </div>
              )}
            </Link>
          </div>
        ))}
      </Reveal>

      {showViewMore && (
        <div className="flex justify-center mt-6 md:mt-10">
          <ViewMoreWorkSection />
        </div>
      )}

      </div>{/* end relative wrapper */}

    </div>
  )
}
