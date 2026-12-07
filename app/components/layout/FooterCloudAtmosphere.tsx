"use client";

import { usePathname } from "next/navigation";
import { CloudShader } from "@/components/ui/cloud-shader";

/**
 * Art-directed atmospheric cloud backdrop for the site footer.
 * Matches the Hero's Sunlit Cerulean palette on the homepage (/)
 * and the About page's Warm Golden Hour palette on /about.
 */
export default function FooterCloudAtmosphere() {
  const pathname = usePathname();
  const isAbout = pathname === "/about";

  const shaderProps = isAbout
    ? {
        skyTopColor: "#F6B88E",
        skyMidColor: "#FFA874",
        skyBottomColor: "#FFBE8F",
        cloudColor: "#FFF5E6",
        cloudShadowColor: "#E59872",
      }
    : {
        skyTopColor: "#669cd1",
        skyBottomColor: "#c3def4",
        cloudColor: "#fffdf8",
      };

  const fallbackGradient = isAbout
    ? "linear-gradient(to bottom, #F6B88E 0%, #FFA874 52%, #FFBE8F 100%)"
    : "linear-gradient(to bottom, #669cd1 0%, #c3def4 100%)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-[10%] left-0 right-0 h-[110%] overflow-hidden select-none z-0"
    >
      {/* Half-resolution GPU upscale + gradual top & bottom alpha mask */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.22) 14%, rgba(0,0,0,0.68) 28%, rgba(0,0,0,1) 42%, rgba(0,0,0,1) 62%, rgba(0,0,0,0.65) 78%, rgba(0,0,0,0.22) 90%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.22) 14%, rgba(0,0,0,0.68) 28%, rgba(0,0,0,1) 42%, rgba(0,0,0,1) 62%, rgba(0,0,0,0.65) 78%, rgba(0,0,0,0.22) 90%, rgba(0,0,0,0) 100%)",
        }}
      >
        <div className="absolute h-1/2 w-1/2 origin-top-left scale-200">
          <CloudShader
            speed={0.44}
            count={6}
            lazy
            lazyRootMargin="1800px"
            fallbackGradient={fallbackGradient}
            {...shaderProps}
            className="absolute inset-0"
          />
        </div>
      </div>

      {/* Subtle localized readability mist behind centered footer typography & links */}
      <div
        className="absolute inset-0"
        style={{
          background: isAbout
            ? "radial-gradient(ellipse 34% 42% at 50% 48%, rgba(255,248,240,0.22) 0%, rgba(255,248,240,0.08) 55%, transparent 100%)"
            : "radial-gradient(ellipse 38% 48% at 50% 48%, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.16) 55%, transparent 100%)",
        }}
      />

      {/* Top & bottom atmospheric #ffffff veils for seamless continuity */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.72) 13%, rgba(255,255,255,0.22) 27%, transparent 40%, transparent 64%, rgba(255,255,255,0.32) 78%, rgba(255,255,255,0.78) 91%, #ffffff 100%)",
        }}
      />
    </div>
  );
}
