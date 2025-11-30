import { ArrowRight, Heart } from "lucide-react"
import { dualAboutSection } from "../data/content"
import DecorativeFrame from "./DecorativeFrame"
import Image from "next/image"

export default function FeaturesSection() {
  return (
    <section className="min-h-screen bg-rose-50 flex items-center justify-center overflow-hidden">
      <div className="max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8">
        {/* First section image - full width on mobile, 5 cols on lg */}
        <div className="lg:col-span-5 flex items-center justify-center order-2 lg:order-1">
          <DecorativeFrame src="/images/clinic-interior.jpg" alt="Amista clinic" rotateRight={true} />
        </div>

        {/* First section content - full width on mobile, 7 cols on lg */}
        <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2 text-center lg:text-left">
          <p className="text-xs text-[#6b4250] tracking-wider uppercase">{dualAboutSection.firstSection.label}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-normal text-black tracking-tight font-['Georgia']">
            {dualAboutSection.firstSection.heading}
          </h2>
          {dualAboutSection.firstSection.paragraphs.map((para, i) => (
            <p key={i} className="mt-4 text-sm text-[#3c3838] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {para}
            </p>
          ))}
          <button className="mt-6 w-[120px] h-10 border border-[#4a1220] rounded-md text-[#4a1220] flex items-center justify-center gap-2 hover:bg-[#4a1220] hover:text-white transition mx-auto lg:mx-0">
            {dualAboutSection.firstSection.buttonText} <ArrowRight size={14} />
          </button>
        </div>

        {/* Swirl divider - full width */}
        <div className="lg:col-span-12 flex items-center justify-center my-8 lg:my-12 order-3">
          <Image src="/swirl.svg" alt="" width={200} height={200} />
        </div>

        {/* Second section content - full width on mobile, 7 cols on lg */}
        <div className="lg:col-span-7 flex flex-col justify-center order-4 text-center lg:text-left">
          <p className="text-xs text-[#6b4250] tracking-wider uppercase">{dualAboutSection.secondSection.label}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-normal text-black tracking-tight font-['Georgia']">
            {dualAboutSection.secondSection.heading}
          </h2>
          {dualAboutSection.secondSection.paragraphs.map((para, i) => (
            <p key={i} className="mt-4 text-sm text-[#3c3838] max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {para}
            </p>
          ))}
          <button className="mt-6 w-[120px] h-10 border border-[#4a1220] rounded-md text-[#4a1220] flex items-center justify-center gap-2 hover:bg-[#4a1220] hover:text-white transition mx-auto lg:mx-0">
            {dualAboutSection.secondSection.buttonText} <Heart size={14} />
          </button>
        </div>

        {/* Second section image - full width on mobile, 5 cols on lg */}
        <div className="lg:col-span-5 flex items-center justify-center order-5">
          <DecorativeFrame src="/images/treatment-room.jpg" alt="Amista treatments" rotateRight={false} />
        </div>
      </div>
    </section>
  )
}
