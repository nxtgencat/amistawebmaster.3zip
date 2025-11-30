import Image from "next/image"
import Link from "next/link"
import { CheckCircle, Award, Users, Clock, Shield } from "lucide-react"
import { aboutContent, contactInfo } from "@/data/content"

export const metadata = {
  title: "About Us | Amista Cosmetology Clinic",
  description:
    "Learn about Amista Cosmetology Clinic - Hyderabad's trusted destination for advanced skin, hair, and cosmetic treatments with 10+ years of excellence.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium mb-6">
              About Amista
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight">
              {aboutContent.heading}
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">{aboutContent.description}</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: "Board-Certified", desc: "Expert cosmo-dermatologists" },
              { icon: Shield, title: "US-FDA Approved", desc: "Advanced equipment & technology" },
              { icon: Clock, title: "10+ Years", desc: "Of clinical excellence" },
              { icon: Users, title: "10,000+", desc: "Satisfied clients" },
            ].map((item) => (
              <div key={item.title} className="p-6 bg-card border border-border rounded-xl text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                Our Mission
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6">
                Empowering confidence through exceptional care
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Amista, we believe everyone deserves to feel confident in their own skin. Our mission is to provide
                world-class cosmetic treatments that are safe, effective, and tailored to each individual&apos;s unique
                needs and goals.
              </p>
              <ul className="space-y-3">
                {aboutContent.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/about-clinic-interior.jpg"
                alt="Amista Clinic interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Our Locations
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-foreground">
              Conveniently located across Hyderabad
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {contactInfo.locations.map((location) => (
              <div key={location.name} className="p-6 bg-card border border-border rounded-xl">
                <h3 className="font-semibold text-foreground text-lg mb-3">{location.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{location.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold mb-6">
            Ready to start your transformation?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Book your complimentary consultation today and discover personalized treatments designed just for you.
          </p>
          <Link
            href="/book"
            className="inline-flex px-8 py-3 bg-white text-primary rounded-full hover:bg-white/90 transition-colors font-medium"
          >
            Book Free Consultation
          </Link>
        </div>
      </section>
    </main>
  )
}
