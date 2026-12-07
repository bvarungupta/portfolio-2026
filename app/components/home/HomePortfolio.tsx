import Image from "next/image"
import HeroContent from "./HeroContent"
import WorkGallery from "./workGallery"
import ParallaxImages from "./ParallaxImages"
import EmailSection from "./EmailSection"
import HeroCloudAtmosphere from "./HeroCloudAtmosphere"
import VisualIdentityGallery from "./visualIdentityGallery"
import dynamic from "next/dynamic"

const DesignProcessGallery = dynamic(() => import("./DesignProcessGallery"), {
  ssr: false,
})
const MotionDesignGallery = dynamic(() => import("./MotionDesignGallery"), {
  ssr: false,
})
import DeferredVisualExplorations from "./DeferredVisualExplorations"

export default function HomePortfolio() {
  return (
    <div className="bg-white relative overflow-x-clip">
      <HeroCloudAtmosphere />

      <Image
        data-hero-pillar="left"
        src="/images/HomeImages/piller-v.svg"
        alt=""
        width={120}
        height={800}
        className="absolute top-0 h-screen w-auto object-contain object-top pointer-events-none select-none hidden md:block"
        style={{ zIndex: 0, opacity: 0.18, left: "-70px" }}
      />
      <Image
        data-hero-pillar="right"
        src="/images/HomeImages/piller-2-v.svg"
        alt=""
        width={120}
        height={800}
        className="absolute top-0 h-screen w-auto object-contain object-top pointer-events-none select-none hidden md:block"
        style={{ zIndex: 0, opacity: 0.18, right: "-40px" }}
      />

      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="relative min-h-[calc(100vh-120px)] flex flex-col justify-center items-center text-center gap-6 overflow-x-clip md:overflow-visible">
          <ParallaxImages />

          <HeroContent />

          <div data-hero-element="email" className="absolute bottom-36 md:bottom-20 left-0 right-0 flex justify-center items-center" style={{ zIndex: 5, opacity: 0 }}>
            <EmailSection />
          </div>
        </div>

        <div className="relative">
          <div data-section="work">
            <WorkGallery featuredOnly={true} showViewMore={true} />
          </div>

          <div data-section="design-process">
            <DesignProcessGallery />
          </div>

          <div data-section="visual-identity">
            <VisualIdentityGallery />
          </div>

          <div data-section="motion-design">
            <MotionDesignGallery />
          </div>

          <div data-section="visual-explorations">
            <DeferredVisualExplorations />
          </div>
        </div>

      </div>
    </div>
  )
}
