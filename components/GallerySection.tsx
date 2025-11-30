import { galleryHeroSection } from "../data/content"
import Image from "next/image"

export default function GallerySection() {
  return (
    <section className="min-h-screen bg-[#FDEFF1] flex flex-col items-center text-gray-900 overflow-hidden">
      <header className="w-full max-w-6xl mx-auto pt-10 text-center px-4">
        <div className="text-xs tracking-widest text-[#5b2b35]">{galleryHeroSection.welcomeLabel}</div>
        <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-normal text-black tracking-tight font-['Georgia']">
          {galleryHeroSection.heading}
        </h2>
        <p className="mt-4 text-base max-w-2xl mx-auto text-gray-700">{galleryHeroSection.description}</p>
      </header>

      <div className="w-full max-w-6xl mx-auto mt-12 relative px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <Image
            src="/wave.svg"
            alt=""
            width={1200}
            height={420}
            className="w-full max-w-[1400px] h-auto sm:h-[520px] object-contain"
          />
        </div>

        <div className="relative z-10 flex flex-wrap items-end justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-10">
          {/* Card 1 */}
          <article className="w-[calc(50%-8px)] sm:w-36 md:w-44 lg:w-56 bg-white rounded-xl overflow-hidden shadow-sm transform -translate-y-2 sm:-translate-y-6">
            <Image
              src="/images/skin-treatment-before-after.jpg"
              alt="Skin treatment results"
              width={224}
              height={360}
              className="w-full h-[180px] sm:h-[280px] md:h-[320px] lg:h-[360px] object-cover"
            />
          </article>
          {/* Card 2 */}
          <article className="w-[calc(50%-8px)] sm:w-40 md:w-48 lg:w-60 bg-white rounded-xl overflow-hidden shadow-sm -translate-y-4 sm:-translate-y-12">
            <Image
              src="/images/happy-patient-clinic.jpg"
              alt="Happy patient at Amista"
              width={240}
              height={400}
              className="w-full h-[200px] sm:h-[300px] md:h-[360px] lg:h-[400px] object-cover"
            />
          </article>
          {/* Card 3 - hidden on mobile, shown on sm+ */}
          <article className="hidden sm:block w-36 md:w-44 lg:w-56 bg-white rounded-xl overflow-hidden shadow-sm -translate-y-1 sm:-translate-y-4">
            <Image
              src="/images/laser-treatment-procedure.jpg"
              alt="Laser treatment procedure"
              width={224}
              height={360}
              className="w-full h-[280px] md:h-[320px] lg:h-[360px] object-cover"
            />
          </article>
          {/* Card 4 - hidden on mobile and sm, shown on md+ */}
          <article className="hidden md:block w-48 lg:w-60 bg-white rounded-xl overflow-hidden shadow-sm -translate-y-8">
            <Image
              src="/images/cosmetic-clinic-doctor.jpg"
              alt="Expert doctor at Amista"
              width={240}
              height={420}
              className="w-full h-[360px] lg:h-[420px] object-cover"
            />
          </article>
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto mt-16 mb-20 px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {galleryHeroSection.stats.map((stat, i) => (
            <div key={i} className="relative px-8 py-10 text-center group">
              {/* Divider line - hide on last item for mobile, hide on last item for desktop */}
              {i < galleryHeroSection.stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gradient-to-b from-transparent via-gray-300 to-transparent" />
              )}

              <div className="text-5xl md:text-6xl lg:text-7xl font-light text-[#2f2b30] mb-3 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm uppercase tracking-widest text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
