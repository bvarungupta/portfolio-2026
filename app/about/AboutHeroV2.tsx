"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import SocialCards, { DEMO_CARDS } from "@/components/ui/card-fan-carousel";

gsap.registerPlugin(ScrollTrigger);

interface StickerProps {
  src: string;
  /** Native pixel dimensions (for aspect ratio & zero CLS) */
  width: number;
  height: number;
  /** Inline slot dimensions in px (reserves space without inflating line-height) */
  slotW: number;
  slotH: number;
  /** Rendered image dimensions in px (preserves native aspect ratio) */
  imgW: number;
  imgH: number;
  rotate?: string;
  extraClass?: string;
  pixelated?: boolean;
}

const STICKER_SCALE = 1.18;

function InlineSticker({
  src,
  width,
  height,
  slotW,
  slotH,
  imgW,
  imgH,
  rotate = "",
  extraClass = "",
  imgClass = "",
  pixelated = false,
  beforePunctuation = false,
  alignBottom = false,
}: StickerProps & {
  beforePunctuation?: boolean;
  alignBottom?: boolean;
  imgClass?: string;
}) {
  const [peeled, setPeeled] = useState(false);
  const peelTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (peelTimerRef.current) window.clearTimeout(peelTimerRef.current);
    };
  }, []);

  const triggerTapPeel = () => {
    setPeeled(true);
    if (peelTimerRef.current) window.clearTimeout(peelTimerRef.current);
    peelTimerRef.current = window.setTimeout(() => setPeeled(false), 650);
  };

  const marginClass = beforePunctuation
    ? "ml-1.5 mr-0.5"
    : "mx-1 sm:mx-1.5";
  const scaledSlotW = Math.round(slotW * STICKER_SCALE);
  const scaledImgW = Math.round(imgW * STICKER_SCALE);
  const scaledImgH = Math.round(imgH * STICKER_SCALE);
  // Keep slotH fixed within the natural line-height so every line stays evenly spaced
  const fixedSlotH = slotH;
  return (
    <span
      aria-hidden="true"
      onClick={triggerTapPeel}
      className={`group/sticker inline-flex ${alignBottom ? "items-end" : "items-center"} justify-center align-middle ${marginClass} relative select-none pointer-events-auto cursor-pointer shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${peeled ? "!rotate-0 scale-[1.28] -translate-y-0.5 z-20" : `${rotate} hover:!rotate-0 hover:scale-[1.28] hover:-translate-y-0.5 hover:z-20 active:scale-[1.14]`} ${extraClass}`}
      style={{
        width: `${scaledSlotW}px`,
        height: `${fixedSlotH}px`,
        verticalAlign: alignBottom ? "-0.08em" : "-0.14em",
      }}
    >
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        loading="eager"
        decoding="async"
        draggable={false}
        className={`max-w-none block transition-[filter] duration-300 ease-out ${peeled ? "drop-shadow-[0_6px_12px_rgba(17,24,39,0.22)]" : "group-hover/sticker:drop-shadow-[0_6px_12px_rgba(17,24,39,0.22)]"} ${imgClass}`}
        style={{
          width: `${scaledImgW}px`,
          height: `${scaledImgH}px`,
          imageRendering: pixelated ? "pixelated" : "auto",
        }}
      />
    </span>
  );
}

const storyParagraphs: React.ReactNode[] = [
  <>
    Based in India 🇮🇳, building for people everywhere
    <InlineSticker
      src="/images/about-gifs/earth.gif"
      width={480}
      height={456}
      slotW={26}
      slotH={22}
      imgW={28}
      imgH={27}
      rotate="-rotate-6"
      extraClass="-translate-y-0.5"
    />
    <br />
    Designing digital products that make sense to the people using them. I
    take ownership from the first messy
    <InlineSticker
      src="/images/about-gifs/messy.gif"
      width={480}
      height={480}
      slotW={26}
      slotH={22}
      imgW={28}
      imgH={28}
      rotate="rotate-3"
    />
    idea to the final shipped product
    <InlineSticker
      src="/images/about-gifs/shipped.gif"
      width={480}
      height={479}
      slotW={24}
      slotH={22}
      imgW={25}
      imgH={25}
      rotate="-rotate-3"
      beforePunctuation
    />
    . The thinking, the decisions, and the details in between.
  </>,
  <>
    I work across mobile apps, web products, SaaS, FinTech
    <InlineSticker
      src="/images/about-gifs/fintech.gif"
      width={480}
      height={480}
      slotW={22}
      slotH={22}
      imgW={22}
      imgH={22}
      rotate="-rotate-6"
      beforePunctuation
    />
    , EdTech
    <InlineSticker
      src="/images/about-gifs/edtech.gif"
      width={480}
      height={480}
      slotW={24}
      slotH={22}
      imgW={25}
      imgH={25}
      rotate="rotate-3"
      beforePunctuation
    />
    , HealthTech
    <InlineSticker
      src="/images/about-gifs/healthtech.gif"
      width={480}
      height={480}
      slotW={24}
      slotH={22}
      imgW={25}
      imgH={25}
      rotate="-rotate-3"
      beforePunctuation
    />
    , and whatnot. I like turning complicated problems
    <InlineSticker
      src="/images/about-gifs/complex.gif"
      width={480}
      height={360}
      slotW={30}
      slotH={22}
      imgW={32}
      imgH={24}
      rotate="-rotate-3"
    />
    into experiences that feel simple, intuitive, and just make sense.
  </>,
  <>
    I&apos;m particular about the little things. The interaction that feels
    slightly off, the two pixels that don&apos;t line up
    <InlineSticker
      src="/images/about-gifs/little-things1.gif"
      width={480}
      height={480}
      slotW={26}
      slotH={22}
      imgW={30}
      imgH={30}
      rotate="-rotate-3"
      beforePunctuation
    />
    , the tiny decision that makes everything click. Outside product design, I
    explore visual design, motion, and brand identity
    <InlineSticker
      src="/images/about-gifs/design.gif"
      width={480}
      height={477}
      slotW={26}
      slotH={22}
      imgW={30}
      imgH={30}
      rotate="rotate-3"
      beforePunctuation
    />
    . Apparently, one creative rabbit hole wasn&apos;t enough.
    <InlineSticker
      src="/images/about-gifs/rabbithole.gif"
      width={94}
      height={81}
      slotW={22}
      slotH={20}
      imgW={22}
      imgH={19}
      rotate="rotate-2"
      extraClass="ml-1.5 sm:ml-2"
      pixelated
    />
  </>,
  <>
    Outside work, I&apos;m usually watching anime
    <InlineSticker
      src="/images/about-gifs/anime.gif"
      width={284}
      height={480}
      slotW={28}
      slotH={22}
      imgW={28}
      imgH={47}
      rotate="-rotate-3"
      imgClass="-translate-y-4"
      alignBottom
      beforePunctuation
    />
    , overanalysing a movie
    <InlineSticker
      src="/images/about-gifs/movietime.gif"
      width={420}
      height={480}
      slotW={21}
      slotH={22}
      imgW={22}
      imgH={25}
      rotate="rotate-3"
      alignBottom
      beforePunctuation
    />
    , or getting lost in a book. Brandon Sanderson for the worlds I wish I could
    live in, Dan Brown for the plots that make me say just one more chapter. And
    when I&apos;m not doing either, there&apos;s a good chance How I Met Your
    Mother
    <InlineSticker
      src="/images/about-gifs/himym.gif"
      width={480}
      height={480}
      slotW={24}
      slotH={22}
      imgW={25}
      imgH={25}
      rotate="-rotate-6"
    />
    is playing in the background for the hundredth time.
  </>,
  <>
    I like making things that work beautifully, feel human
    <InlineSticker
      src="/images/about-gifs/feel-human.gif"
      width={480}
      height={480}
      slotW={30}
      slotH={22}
      imgW={32}
      imgH={32}
      rotate="rotate-3"
      imgClass="-translate-y-2"
      alignBottom
      beforePunctuation
    />
    , and don&apos;t need to announce how clever they are. They just work
    <InlineSticker
      src="/images/about-gifs/idea2.gif"
      width={450}
      height={450}
      slotW={24}
      slotH={22}
      imgW={25}
      imgH={25}
      rotate="-rotate-3"
      beforePunctuation
    />
    . And somehow, that&apos;s the hard part.
  </>,
];

export default function AboutHeroV2() {
  const containerRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [transitionDone, setTransitionDone] = useState(false);

  // 1. Wait for page transition / preloader to settle before initiating animations
  useEffect(() => {
    let triggered = false;
    const onDone = () => {
      if (triggered) return;
      triggered = true;
      setTransitionDone(true);
    };

    window.addEventListener("page-transition-complete", onDone);
    window.addEventListener("preloader-complete", onDone);

    const isInitialPreload =
      typeof window !== "undefined" &&
      sessionStorage.getItem("portfolio-preloader-shown") !== "true";
    const timer = setTimeout(onDone, isInitialPreload ? 1800 : 350);

    return () => {
      window.removeEventListener("page-transition-complete", onDone);
      window.removeEventListener("preloader-complete", onDone);
      clearTimeout(timer);
    };
  }, []);

  // 2. Set up Magic UI Blur-In text animation, line by line, sequentially on scroll
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !transitionDone) return;

    let splitInstances: SplitType[] = [];
    let isCleanedUp = false;

    const setupAnimations = async () => {
      if (isCleanedUp) return;

      // Clean up previous splits
      splitInstances.forEach((s) => s.revert());
      splitInstances = [];

      // Ensure custom fonts are loaded so line wrapping measurements are pixel-exact
      if (typeof document !== "undefined" && document.fonts) {
        try {
          await document.fonts.ready;
        } catch {
          // ignore font loading error fallback
        }
      }
      if (isCleanedUp) return;

      // ── Animate Header & Subtitle with Magic UI blur-in ──
      const headerElements = [h1Ref.current, subtitleRef.current].filter(Boolean);
      if (headerElements.length > 0) {
        gsap.fromTo(
          headerElements,
          {
            opacity: 0,
            filter: "blur(10px)",
            y: 14,
          },
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
          }
        );
      }

      // ── Split editorial paragraphs into natural visual lines (preserving inline stickers) ──
      const paragraphElements = Array.from(
        el.querySelectorAll<HTMLElement>("[data-reveal='editorial-p']")
      );

      paragraphElements.forEach((p) => {
        const split = new SplitType(p, {
          types: "words",
          wordClass: "magic-word",
        });
        splitInstances.push(split);

        const nodes = Array.from(p.childNodes);
        const lines: Node[][] = [];
        let currentLine: Node[] = [];
        let currentMidY: number | null = null;

        nodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const elNode = node as HTMLElement;
            if (elNode.tagName === "BR") return;
            const rect = elNode.getBoundingClientRect();
            const midY = rect.top + rect.height / 2;

            if (currentMidY === null || Math.abs(midY - currentMidY) <= 22) {
              if (currentMidY === null || elNode.classList.contains("magic-word")) {
                currentMidY = midY;
              }
              currentLine.push(node);
            } else {
              lines.push(currentLine);
              currentLine = [node];
              currentMidY = midY;
            }
          } else {
            currentLine.push(node);
          }
        });
        if (currentLine.length > 0) lines.push(currentLine);

        p.innerHTML = "";
        lines.forEach((lineNodes) => {
          const lineEl = document.createElement("span");
          lineEl.className = "magic-blur-line";
          lineEl.style.display = "block";
          lineEl.style.overflow = "visible";
          lineEl.style.willChange = "filter, opacity, transform";
          lineNodes.forEach((n) => lineEl.appendChild(n));
          p.appendChild(lineEl);
        });
      });

      // Gather all lines across all paragraphs in exact sequential document order
      const allLines = Array.from(
        el.querySelectorAll<HTMLElement>(".magic-blur-line")
      );

      if (allLines.length === 0) return;

      // Check which lines are already above the trigger line (e.g. paragraph 1 on viewport load)
      const viewportTriggerY = window.innerHeight * 0.88;

      // Set initial blur-in state for all lines
      gsap.set(allLines, {
        opacity: 0,
        filter: "blur(12px)",
        y: 16,
      });

      // Batch animate with GSAP ScrollTrigger for seamless sequential scroll trigger
      ScrollTrigger.batch(allLines, {
        start: "top 88%",
        once: true,
        interval: 0.08,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 0.55,
            stagger: 0.12, // Sequential one after another line stagger!
            ease: "power2.out",
            overwrite: "auto",
          });
        },
      });

      // Refresh ScrollTrigger to calculate accurate triggers after line splitting
      ScrollTrigger.refresh();
    };

    setupAnimations();

    // Responsive recalculation on window resize
    let resizeTimer: NodeJS.Timeout;
    let lastWidth = typeof window !== "undefined" ? window.innerWidth : 0;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setupAnimations();
      }, 200);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      isCleanedUp = true;
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      splitInstances.forEach((s) => s.revert());
      // Kill only scrolltriggers associated with magic-blur-line
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger && (st.trigger as HTMLElement).classList?.contains("magic-blur-line")) {
          st.kill();
        }
      });
    };
  }, [transitionDone]);

  return (
    <div className="w-full mb-12 sm:mb-16 md:mb-20">
      {/* ── Photo Fan Gallery (Responsive, Compact, Touch & Hover) ── */}
      <div className="w-full flex justify-center overflow-visible pt-0 pb-0">
        <SocialCards cards={DEMO_CARDS} className="py-0 px-0" />
      </div>

      {/* ── Editorial Story Text Section (Magic UI Blur-In Line-by-Line Animations) ── */}
      <div
        ref={containerRef}
        className="max-w-3xl mx-auto px-5 sm:px-8 md:px-10 mt-5 sm:mt-7 md:mt-10"
      >
        {/* Opening Heading + Subtitle with matching font size */}
        <div className="mb-6 sm:mb-8 md:mb-10">
          {/* Opening line - matched font size to subtitle */}
          <h1
            ref={h1Ref}
            className="text-[16px] sm:text-xl md:text-[21px] font-semibold tracking-[-0.01em] text-[#111111] leading-snug sm:leading-normal"
            style={{ fontFamily: "FunnelDisplay, sans-serif" }}
          >
            hi, its varun.
            <InlineSticker
              src="/images/about-gifs/hi.gif"
              width={480}
              height={330}
              slotW={32}
              slotH={22}
              imgW={32}
              imgH={22}
              rotate="-rotate-3"
              extraClass="ml-2"
            />
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-[16px] sm:text-xl md:text-[21px] text-[#161616]/80 font-light italic mt-1 sm:mt-1.5 tracking-[-0.01em] leading-snug sm:leading-normal"
            style={{ fontFamily: "FunnelDisplay, sans-serif" }}
          >
            product designer. chronic overthinker. details guy.
          </p>
        </div>

        {/* Five flowing paragraphs: Animated line-by-line sequentially with Magic UI Blur-In */}
        <div
          className="space-y-5 sm:space-y-6 md:space-y-7 text-[#161616] leading-[1.7] sm:leading-[1.75] md:leading-[1.8] text-[15.5px] sm:text-[16.5px] md:text-[17.5px]"
          style={{ fontFamily: "FunnelDisplay, sans-serif", fontWeight: 400 }}
        >
          {storyParagraphs.map((paragraph, index) => (
            <p
              key={index}
              data-reveal="editorial-p"
              className="text-[#161616] leading-[1.7] sm:leading-[1.75] md:leading-[1.8] text-[15.5px] sm:text-[16.5px] md:text-[17.5px]"
              style={{ fontFamily: "FunnelDisplay, sans-serif", fontWeight: 400 }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
