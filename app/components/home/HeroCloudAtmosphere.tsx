"use client";

import { CloudShader } from "@/components/ui/cloud-shader";

/**
 * Art-directed atmospheric cloud backdrop for the homepage hero.
 * Tuned to a luminous pale-sky & alabaster palette so existing dark typography
 * stays high-contrast, with a multi-stop bottom dissolve into pure #ffffff.
 */
export default function HeroCloudAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 h-[calc(100vh+40px)] min-h-[640px] overflow-hidden select-none"
      style={{ zIndex: 0 }}
    >
      {/* Half-resolution GPU upscale + full-strength upper sky with gradual bottom dissolve */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.72) 73%, rgba(0,0,0,0.28) 87%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.72) 73%, rgba(0,0,0,0.28) 87%, rgba(0,0,0,0) 100%)",
        }}
      >
        <div className="absolute h-1/2 w-1/2 origin-top-left scale-200">
          <CloudShader
            speed={0.48}
            count={6}
            skyTopColor="#669cd1"
            skyBottomColor="#c3def4"
            cloudColor="#fffdf8"
            fallbackGradient="linear-gradient(to bottom, #669cd1 0%, #c3def4 100%)"
            className="absolute inset-0"
          />
        </div>
      </div>

      {/* Tight, subtle localized glow behind center typography only — preserves surrounding sky contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 34% 24% at 50% 47%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.14) 55%, transparent 100%)",
        }}
      />

      {/* Gradual bottom dissolve into #ffffff */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 58%, rgba(255,255,255,0.32) 74%, rgba(255,255,255,0.76) 88%, #ffffff 100%)",
        }}
      />
    </div>
  );
}
