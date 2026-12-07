"use client";

import { CloudShader } from "@/components/ui/cloud-shader";

/**
 * Warm Golden Hour / Peach Dusk cloud backdrop for the About page.
 * Starts at the very top of the page and slowly dissolves into #ffffff
 * through the "Also Here" section.
 */
export default function AboutCloudAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Half-resolution GPU upscale + long gradual fade-out ending at the bottom of "Also Here" */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.8) 68%, rgba(0,0,0,0.42) 82%, rgba(0,0,0,0.12) 92%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.8) 68%, rgba(0,0,0,0.42) 82%, rgba(0,0,0,0.12) 92%, rgba(0,0,0,0) 100%)",
        }}
      >
        <div className="absolute h-1/2 w-1/2 origin-top-left scale-200">
          <CloudShader
            speed={0.42}
            count={6}
            skyTopColor="#829FC4"
            skyMidColor="#E8A987"
            skyBottomColor="#F5B98F"
            cloudColor="#FFF1DF"
            cloudShadowColor="#D99578"
            fallbackGradient="linear-gradient(to bottom, #829FC4 0%, #E8A987 52%, #F5B98F 100%)"
            className="absolute inset-0"
          />
        </div>
      </div>

      {/* Subtle warm-tinted readability veil behind center text (keeps peach/apricot tones vibrant) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 46% at 50% 44%, rgba(255,248,242,0.34) 0%, rgba(255,248,242,0.12) 55%, transparent 100%)",
        }}
      />

      {/* Gradual atmospheric #ffffff dissolve ending cleanly at the bottom of "Also Here" */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 54%, rgba(255,255,255,0.22) 68%, rgba(255,255,255,0.58) 82%, rgba(255,255,255,0.88) 92%, #ffffff 100%)",
        }}
      />
    </div>
  );
}
