import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { servicesNavigation } from "@/data/content"
import { notFound } from "next/navigation"

type CategoryKey = keyof typeof servicesNavigation

const categoryMeta: Record<CategoryKey, { title: string; description: string; image: string }> = {
  hair: {
    title: "Hair Treatments",
    description:
      "Advanced hair restoration and treatment solutions including transplantation, PRP therapy, GFC treatment, and stem cell therapy for healthy, voluminous hair.",
    image: "/images/categories/hair-hero.jpg",
  },
  laser: {
    title: "Laser Treatments",
    description:
      "State-of-the-art laser hair removal treatments for all body areas with US-FDA approved technology for smooth, hair-free skin.",
    image: "/images/categories/laser-hero.jpg",
  },
  skin: {
    title: "Skin Treatments",
    description:
      "Comprehensive skincare solutions from acne treatment to anti-aging therapies, pigmentation correction, and skin rejuvenation procedures.",
    image: "/images/categories/skin-hero.jpg",
  },
  weightLoss: {
    title: "Weight Loss",
    description:
      "Non-invasive body contouring and weight loss treatments including CoolSculpting, RF therapy, and targeted slimming solutions.",
    image: "/images/categories/weight-loss-hero.jpg",
  },
  semiPermanentMakeup: {
    title: "Semi-Permanent Makeup",
    description:
      "Expert semi-permanent makeup services including microblading, lip enhancement, eyebrow shading, and BB Glow for effortless beauty.",
    image: "/images/categories/makeup-hero.jpg",
  },
  bodyContouring: {
    title: "Body Contouring Surgery",
    description:
      "Surgical body sculpting procedures including abdominoplasty, arm lift, buttock augmentation, and more for transformative results.",
    image: "/images/categories/body-hero.jpg",
  },
  breastSurgery: {
    title: "Breast Surgery",
    description:
      "Expert breast surgery procedures including augmentation, fat grafting, and corrective surgeries performed by board-certified surgeons.",
    image: "/images/categories/breast-hero.jpg",
  },
  cosmeticMen: {
    title: "Cosmetic Surgery for Men",
    description:
      "Specialized cosmetic procedures for men including gynecomastia treatment, liposuction, and facial rejuvenation.",
    image: "/images/categories/men-hero.jpg",
  },
  cosmeticGynecology: {
    title: "Cosmetic Gynecology",
    description:
      "Confidential cosmetic gynecology procedures performed by experienced specialists with the highest medical standards.",
    image: "/images/categories/gynecology-hero.jpg",
  },
  facialSurgery: {
    title: "Facial Cosmetic Surgery",
    description:
      "Expert facial surgery procedures including rhinoplasty, facelift, blepharoplasty, and chin augmentation for refined features.",
    image: "/images/categories/facial-hero.jpg",
  },
  morpheus8: {
    title: "Morpheus8",
    description:
      "Revolutionary RF microneedling treatment for skin resurfacing, collagen stimulation, and body contouring with minimal downtime.",
    image: "/images/categories/morpheus8-hero.jpg",
  },
}

const categoryRouteMap: Record<string, CategoryKey> = {
  hair: "hair",
  laser: "laser",
  skin: "skin",
  "weight-loss": "weightLoss",
  makeup: "semiPermanentMakeup",
  body: "bodyContouring",
  breast: "breastSurgery",
  men: "cosmeticMen",
  gynecology: "cosmeticGynecology",
  facial: "facialSurgery",
  morpheus8: "morpheus8",
}

export async function generateStaticParams() {
  return Object.keys(categoryRouteMap).map((category) => ({
    category,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const categoryKey = categoryRouteMap[category]

  if (!categoryKey || !categoryMeta[categoryKey]) {
    return { title: "Service Not Found" }
  }

  const meta = categoryMeta[categoryKey]
  return {
    title: `${meta.title} | Amista Cosmetology Clinic`,
    description: meta.description,
  }
}

export default async function ServiceCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const categoryKey = categoryRouteMap[category]

  if (!categoryKey || !servicesNavigation[categoryKey]) {
    notFound()
  }

  const serviceData = servicesNavigation[categoryKey]
  const meta = categoryMeta[categoryKey]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Services
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight">{meta.title}</h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">{meta.description}</p>
          </div>
        </div>
      </section>

      {/* Hero Image - Now using direct image path */}
      <section className="relative h-64 md:h-96">
        <Image src={meta.image || "/placeholder.svg"} alt={meta.title} fill className="object-cover" />
      </section>

      {/* Treatments Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          {/* Conditions */}
          {serviceData.conditions && serviceData.conditions.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Conditions We Treat</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {serviceData.conditions.map((condition) => (
                  <Link
                    key={condition.href}
                    href={condition.href}
                    className="group p-6 bg-card border border-border rounded-xl hover:border-primary hover:shadow-md transition-all"
                  >
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                      {condition.name}
                    </h3>
                    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary transition-colors">
                      Learn more
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Treatments */}
          <div>
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Available Treatments</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {serviceData.treatments.map((treatment) => (
                <Link
                  key={treatment.href}
                  href={treatment.href}
                  className="group p-6 bg-card border border-border rounded-xl hover:border-primary hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                    {treatment.name}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary transition-colors">
                    Learn more
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a complimentary consultation with our specialists to discuss your {meta.title.toLowerCase()} options.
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
