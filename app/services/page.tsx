import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { servicesSection } from "@/data/content"

export const metadata = {
  title: "Our Services | Amista Cosmetology Clinic",
  description:
    "Explore 100+ cosmetic treatments at Amista - Hair transplant, skin treatments, laser therapy, weight loss, permanent makeup, and more.",
}

const serviceLinks = [
  { title: "Hair Treatments", href: "/services/hair", image: "/images/services/hair-transplant.jpg" },
  { title: "Skin Treatments", href: "/services/skin", image: "/images/services/skin-treatment.jpg" },
  { title: "Laser Treatments", href: "/services/laser", image: "/images/services/laser-treatment.jpg" },
  { title: "Weight Loss", href: "/services/weight-loss", image: "/images/services/weight-loss.jpg" },
  { title: "Semi-Permanent Makeup", href: "/services/makeup", image: "/images/services/permanent-makeup.jpg" },
  { title: "Body Contouring Surgery", href: "/services/body", image: "/images/services/body-surgery.jpg" },
  { title: "Breast Surgery", href: "/services/breast", image: "/images/services/breast-surgery.jpg" },
  { title: "Cosmetic Surgery for Men", href: "/services/men", image: "/images/services/men-cosmetic.jpg" },
  { title: "Cosmetic Gynecology", href: "/services/gynecology", image: "/images/services/gynecology.jpg" },
  { title: "Facial Cosmetic Surgery", href: "/services/facial", image: "/images/services/facial-surgery.jpg" },
  { title: "Morpheus8", href: "/services/morpheus8", image: "/images/services/morpheus8.jpg" },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium mb-6">
              Our Services
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight">
              {servicesSection.heading}
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">{servicesSection.description}</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceLinks.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group relative overflow-hidden rounded-xl border border-border bg-card hover:shadow-lg transition-all"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                    <span className="inline-flex items-center gap-2 text-sm text-white/80 group-hover:text-white transition-colors">
                      Explore treatments
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6">
            Not sure which treatment is right for you?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a complimentary consultation with our experts. We&apos;ll assess your needs and recommend the best
            treatment plan for your goals.
          </p>
          <Link
            href="/book"
            className="inline-flex px-8 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors font-medium"
          >
            Book Free Consultation
          </Link>
        </div>
      </section>
    </main>
  )
}
