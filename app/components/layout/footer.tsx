"use client"

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DISABLE_WELCOME } from '../../lib/welcomeConfig'
import AngelRevealFigure from '../home/AngelRevealFigure'
import FooterCloudAtmosphere from './FooterCloudAtmosphere'

gsap.registerPlugin(ScrollTrigger)

const EMAIL_ADDRESS = 'bvarungupta@gmail.com'
const CAL_BOOKING_URL = 'https://cal.com/bvarungupta/15min'

const socialLinks = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/bvarungupta', icon: '/images/HomeImages/linkedin.svg', color: '#0077b5' },
  { label: 'Behance', href: 'https://behance.net/bvarungupta', icon: '/images/HomeImages/behance.svg', color: '#0057ff' },
  { label: 'Dribbble', href: 'https://dribbble.com/bvarungupta', icon: '/images/HomeImages/dribbble.svg', color: '#ea4c89' },
]

export default function Footer() {
  const pathname = usePathname()
  const [welcomeActive, setWelcomeActive] = useState(!DISABLE_WELCOME)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const [mailCopied, setMailCopied] = useState(false)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
    } catch {
      const el = document.createElement('textarea')
      el.value = EMAIL_ADDRESS
      el.style.cssText = 'position:fixed;opacity:0;pointer-events:none;'
      document.body.appendChild(el)
      el.focus()
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setMailCopied(true)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => setMailCopied(false), 1500)
  }

  const footerRef = useRef<HTMLElement>(null)
  const leftCloudRef = useRef<HTMLDivElement>(null)
  const rightCloudRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (DISABLE_WELCOME) {
      setWelcomeActive(false)
      return
    }

    if (sessionStorage.getItem('welcome-shown') === 'true') {
      setWelcomeActive(false)
    }

    const handleWelcomeFinished = () => {
      setWelcomeActive(false)
    }
    window.addEventListener('welcome-finished', handleWelcomeFinished)
    return () => {
      window.removeEventListener('welcome-finished', handleWelcomeFinished)
    }
  }, [])

  // Scroll-based Slide-In: left and right clouds smoothly slide in from both sides as footer enters
  useEffect(() => {
    const leftEl = leftCloudRef.current
    const rightEl = rightCloudRef.current
    const footerEl = footerRef.current
    if (!leftEl || !rightEl || !footerEl) return

    const mm = gsap.matchMedia()

    // Desktop: Left & right clouds slide in smoothly from both sides to frame the content
    mm.add('(min-width: 640px)', () => {
      gsap.fromTo(
        leftEl,
        {
          xPercent: -40,
          y: 20,
          scale: 0.93,
        },
        {
          xPercent: 0,
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footerEl,
            start: 'top bottom+=200',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      )

      gsap.fromTo(
        rightEl,
        {
          xPercent: 40,
          y: 20,
          scale: 0.93,
        },
        {
          xPercent: 0,
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footerEl,
            start: 'top bottom+=200',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      )
    })

    // Mobile: Top & bottom clouds slide in from left and right edges
    mm.add('(max-width: 639px)', () => {
      gsap.fromTo(
        leftEl,
        {
          xPercent: -35,
          y: -10,
        },
        {
          xPercent: 0,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footerEl,
            start: 'top bottom+=150',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      )

      gsap.fromTo(
        rightEl,
        {
          xPercent: 35,
          y: 10,
        },
        {
          xPercent: 0,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footerEl,
            start: 'top bottom+=150',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      )
    })

    const handleRefresh = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('welcome-finished', handleRefresh)
    window.addEventListener('resize', handleRefresh)
    const timer = setTimeout(handleRefresh, 400)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('welcome-finished', handleRefresh)
      window.removeEventListener('resize', handleRefresh)
      mm.revert()
    }
  }, [welcomeActive])

  return (
    <footer
      ref={footerRef}
      className={`${pathname?.startsWith('/lab/iso-pad') ? 'mt-0' : 'mt-20'} relative bg-white pt-[calc(48vw_+_16px)] sm:pt-12 pb-[calc(49vw_-_22px)] sm:pb-6 overflow-x-clip ${
        pathname === '/' && welcomeActive ? 'invisible pointer-events-none' : ''
      }`}
    >
      {/* ── Atmospheric Cloud Shader Backdrop (Seamless Top & Bottom Fade) ── */}
      <FooterCloudAtmosphere />

      {/* ── Parallax Cloud Layer with WebGL Shader Reveal ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
        {/* Left Cloud: Anchored at top-0 on mobile; on desktop brought closer, dynamically moving away as screen size shrinks (zero overlap) */}
        <div
          ref={leftCloudRef}
          className="absolute top-0 -left-[16vw] sm:top-auto sm:bottom-0 sm:left-auto sm:right-[calc(50%+clamp(180px,265px-5vw,220px))] w-[96vw] sm:w-[clamp(450px,40vw,680px)] pointer-events-auto select-none opacity-100"
          style={{ willChange: 'transform' }}
        >
          <AngelRevealFigure
            name="footer-left"
            src="/images/footer/leftcloud-color.webp"
            paintedSrc="/images/footer/leftcloud-color.webp?v=30"
            alt="Left Cloud Atmosphere"
            width={3548}
            height={1774}
            className="w-full h-auto object-contain block"
            priority={true}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 768px) 96vw, 48vw"
          />
        </div>

        {/* Right Cloud: Anchored at bottom-0 on mobile; on desktop brought closer, dynamically moving away as screen size shrinks (zero overlap) */}
        <div
          ref={rightCloudRef}
          className="absolute bottom-0 -right-[16vw] sm:bottom-0 sm:right-auto sm:left-[calc(50%+clamp(180px,265px-5vw,220px))] w-[92vw] sm:w-[clamp(430px,38vw,640px)] pointer-events-auto select-none opacity-100"
          style={{ willChange: 'transform' }}
        >
          <AngelRevealFigure
            name="footer-right"
            src="/images/footer/rightcloud-color.webp"
            paintedSrc="/images/footer/rightcloud-color.webp?v=30"
            alt="Right Cloud Atmosphere"
            width={3312}
            height={1774}
            className="w-full h-auto object-contain block"
            priority={true}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 768px) 92vw, 45vw"
          />
        </div>
      </div>

      {/* ── Footer Content (Option 1: centered, elevated z-10 for zero overlap) ── */}
      <div className="max-w-xl mx-auto w-full px-5 sm:px-6 pb-6 relative z-10">
        {/* Big name */}
        <div className="pb-2 sm:pb-3 text-center relative flex items-center justify-center gap-0">
          {/* Left branch */}
          <img
            src="/images/HomeImages/branch.svg"
            aria-hidden="true"
            className="hidden sm:block shrink-0 pointer-events-none select-none"
            style={{
              height: '140px',
              width: 'auto',
              transform: 'rotate(90deg)',
              filter: 'brightness(0) opacity(0.18)',
              marginRight: '-24px',
            }}
          />

          <div className="flex flex-col items-center translate-y-4 sm:translate-y-5">
            <h2
              className="text-[clamp(2.5rem,7vw,5.5rem)] leading-none tracking-tight text-black select-none"
              aria-hidden="true"
            >
              <span style={{ fontFamily: 'VarunCapsSans, sans-serif', fontSize: '1.4em' }}>V</span>
              <span style={{ fontFamily: 'SatishSans, sans-serif', marginLeft: '6px' }}>arun</span>
            </h2>
          </div>

          {/* Right branch — mirrored */}
          <img
            src="/images/HomeImages/branch.svg"
            aria-hidden="true"
            className="hidden sm:block shrink-0 pointer-events-none select-none"
            style={{
              height: '140px',
              width: 'auto',
              transform: 'rotate(90deg) scaleX(-1)',
              filter: 'brightness(0) opacity(0.18)',
              marginLeft: '-24px',
            }}
          />
        </div>

        {/* Footer items: LinkedIn, Behance, Dribbble, Book a Call, Mail + copy (2 rows on mobile, 1 row on desktop) */}
        <div className="pt-4 sm:pt-6 pb-4 sm:pb-5 flex flex-col items-center gap-5 w-full">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-9 w-full">
            <div className="flex items-center justify-center gap-7 sm:gap-9">
              {socialLinks.map((l) => {
                const isHovered = hoveredLink === l.label
                return (
                  <div key={l.label} className="relative">
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setHoveredLink(l.label)}
                      onMouseLeave={() => setHoveredLink(null)}
                      className="text-xs sm:text-sm font-light tracking-wide leading-tight transition-colors duration-200 block py-0.5"
                      style={{
                        fontFamily: 'FunnelDisplay, sans-serif',
                        color: isHovered ? '#0a0a0a' : '#4b5563',
                      }}
                    >
                      {l.label}
                    </a>
                  </div>
                )
              })}
            </div>

            <div className="flex items-center justify-center gap-7 sm:gap-9">
              {/* Book a Call (naturally inline before Mail) */}
              <div className="relative">
                <a
                  href={CAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredLink('Book a Call')}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="text-xs sm:text-sm font-light tracking-wide leading-tight transition-colors duration-200 block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500 rounded-sm"
                  style={{
                    fontFamily: 'FunnelDisplay, sans-serif',
                    color: hoveredLink === 'Book a Call' ? '#0a0a0a' : '#4b5563',
                  }}
                >
                  Book a Call
                </a>
              </div>

              {/* Mail (mailto hyperlink + independent copy icon button) */}
              <div className="relative flex items-center gap-0.5">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                onMouseEnter={() => setHoveredLink('Mail')}
                onMouseLeave={() => setHoveredLink(null)}
                title={`Email ${EMAIL_ADDRESS}`}
                className="text-xs sm:text-sm font-light tracking-wide leading-tight transition-colors duration-200 block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500 rounded-sm"
                style={{
                  fontFamily: 'FunnelDisplay, sans-serif',
                  color: hoveredLink === 'Mail' ? '#0a0a0a' : '#4b5563',
                }}
              >
                Mail
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => setHoveredLink('Copy')}
                onMouseLeave={() => setHoveredLink(null)}
                title={mailCopied ? 'Copied!' : 'Copy email'}
                aria-label={mailCopied ? 'Copied!' : 'Copy email'}
                className="inline-flex items-center justify-center w-5 h-5 rounded-sm transition-colors duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
                style={{
                  color: mailCopied ? '#16a34a' : hoveredLink === 'Copy' ? '#0a0a0a' : '#4b5563',
                }}
              >
                {mailCopied ? (
                  <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2.5 7.2l3 3 6-6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <rect x="4.8" y="4.8" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M9 4.8V3.2a1.2 1.2 0 0 0-1.2-1.2H3.2A1.2 1.2 0 0 0 2 3.2v4.6A1.2 1.2 0 0 0 3.2 9h1.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                )}
              </button>
              </div>
            </div>
          </div>

          {/* Logo + Copyright centered below */}
          <div className="pt-2 flex items-center justify-center gap-2.5 text-center">
            <Image
              src="/images/common/vg-outline.svg"
              alt="Varun Gupta Portfolio Logo"
              width={22}
              height={22}
              className="opacity-50"
            />
            <span
              className="text-xs sm:text-sm font-light tracking-wide text-gray-700"
              style={{ fontFamily: 'FunnelDisplay, sans-serif' }}
            >
              © 2026 Varun Gupta
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
