import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Phone } from "lucide-react"
import { servicesNavigation, contactInfo } from "@/data/content"
import { notFound } from "next/navigation"

type CategoryKey = keyof typeof servicesNavigation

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

const categoryImageMap: Record<string, string> = {
  hair: "/images/services/hair-transplant.jpg",
  laser: "/images/services/laser-treatment.jpg",
  skin: "/images/services/skin-treatment.jpg",
  "weight-loss": "/images/services/weight-loss.jpg",
  makeup: "/images/services/permanent-makeup.jpg",
  body: "/images/services/body-surgery.jpg",
  breast: "/images/services/breast-surgery.jpg",
  men: "/images/services/men-cosmetic.jpg",
  gynecology: "/images/services/gynecology.jpg",
  facial: "/images/services/facial-surgery.jpg",
  morpheus8: "/images/services/morpheus8.jpg",
}

export async function generateStaticParams() {
  const params: { category: string; treatment: string }[] = []

  Object.entries(categoryRouteMap).forEach(([routeCategory, categoryKey]) => {
    const service = servicesNavigation[categoryKey]

    if (service.conditions) {
      service.conditions.forEach((condition) => {
        const treatmentSlug = condition.href.split("/").pop()
        if (treatmentSlug) {
          params.push({ category: routeCategory, treatment: treatmentSlug })
        }
      })
    }

    service.treatments.forEach((treatment) => {
      const treatmentSlug = treatment.href.split("/").pop()
      if (treatmentSlug) {
        params.push({ category: routeCategory, treatment: treatmentSlug })
      }
    })
  })

  return params
}

function findTreatment(category: string, treatment: string) {
  const categoryKey = categoryRouteMap[category]
  if (!categoryKey) return null

  const service = servicesNavigation[categoryKey]
  if (!service) return null

  // Search in conditions
  if (service.conditions) {
    const condition = service.conditions.find((c) => c.href.endsWith(`/${treatment}`))
    if (condition) return { name: condition.name, type: "condition", categoryKey }
  }

  // Search in treatments
  const treatmentItem = service.treatments.find((t) => t.href.endsWith(`/${treatment}`))
  if (treatmentItem) return { name: treatmentItem.name, type: "treatment", categoryKey }

  return null
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; treatment: string }> }) {
  const { category, treatment } = await params
  const treatmentData = findTreatment(category, treatment)

  if (!treatmentData) {
    return { title: "Treatment Not Found" }
  }

  return {
    title: `${treatmentData.name} | Amista Cosmetology Clinic`,
    description: `Learn about ${treatmentData.name} at Amista Cosmetology Clinic. Expert care with US-FDA approved technology.`,
  }
}

export default async function TreatmentPage({ params }: { params: Promise<{ category: string; treatment: string }> }) {
  const { category, treatment } = await params
  const treatmentData = findTreatment(category, treatment)

  if (!treatmentData) {
    notFound()
  }

  const categoryLabel = servicesNavigation[treatmentData.categoryKey].label
  const treatmentImage = categoryImageMap[category] || "/images/services/skin-treatment.jpg"

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <Link
            href={`/services/${category}`}
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to {categoryLabel}
          </Link>
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium mb-6">
              {categoryLabel}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight">
              {treatmentData.name}
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              Experience exceptional {treatmentData.name.toLowerCase()} at Amista with our expert team and US-FDA
              approved technology.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="aspect-video relative rounded-xl overflow-hidden">
                <Image
                  src={treatmentImage || "/placeholder.svg"}
                  alt={treatmentData.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-4">About This Treatment</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {treatmentData.name} is one of our most popular{" "}
                  {treatmentData.type === "condition" ? "solutions" : "treatments"} at Amista Cosmetology Clinic. Our
                  expert cosmo-dermatologists use the latest US-FDA approved technology to deliver safe, effective
                  results tailored to your unique needs.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  During your consultation, our specialists will assess your individual requirements and create a
                  personalized treatment plan designed to achieve your aesthetic goals with minimal downtime.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Benefits</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {[
                    "Performed by board-certified specialists",
                    "US-FDA approved equipment",
                    "Personalized treatment plans",
                    "Minimal downtime",
                    "Natural-looking results",
                    "Comprehensive aftercare support",
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-4">What to Expect</h2>
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "Consultation",
                      desc: "Meet with our specialist for a thorough assessment and personalized treatment plan.",
                    },
                    {
                      step: "2",
                      title: "Procedure",
                      desc: "Receive your treatment in our state-of-the-art facilities with expert care.",
                    },
                    {
                      step: "3",
                      title: "Recovery",
                      desc: "Follow our comprehensive aftercare guidelines for optimal results.",
                    },
                    {
                      step: "4",
                      title: "Follow-up",
                      desc: "Regular check-ins to monitor progress and ensure your satisfaction.",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Book Your Consultation</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Get started with a complimentary consultation to discuss your {treatmentData.name.toLowerCase()}{" "}
                  options.
                </p>
                <Link
                  href="/book"
                  className="block w-full text-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium mb-4"
                >
                  Book Free Consultation
                </Link>
                <div className="text-center text-sm text-muted-foreground mb-4">or call us directly</div>
                <div className="space-y-2">
                  {contactInfo.phones.slice(0, 2).map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="flex items-center justify-center gap-2 text-primary hover:underline"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span className="text-sm">{phone}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-muted/30 rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-3">Why Choose Amista?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 10+ years of excellence</li>
                  <li>• 10,000+ satisfied clients</li>
                  <li>• Board-certified specialists</li>
                  <li>• US-FDA approved equipment</li>
                  <li>• 3 convenient locations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
