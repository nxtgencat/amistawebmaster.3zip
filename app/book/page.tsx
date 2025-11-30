import type { Metadata } from "next"
import BookingForm from "@/components/BookingForm"
import { CheckCircle, Phone, Calendar, MapPin, Clock, Shield, Award, Users } from "lucide-react"
import { contactInfo } from "@/data/content"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Book Consultation | Amista Cosmetology Clinic",
  description:
    "Book your free consultation at Amista Cosmetology Clinic. Expert advice for skin, hair, and cosmetic treatments.",
}

export default function BookPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-primary text-primary-foreground overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                Free Consultation
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight">
                Start Your Transformation Journey Today
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                Schedule a complimentary consultation with our expert cosmo-dermatologists. We&apos;ll create a
                personalized treatment plan tailored to your unique goals.
              </p>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-primary-foreground/90" />
                  <p className="text-xs text-primary-foreground/70">FDA Approved</p>
                </div>
                <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl">
                  <Award className="w-6 h-6 mx-auto mb-2 text-primary-foreground/90" />
                  <p className="text-xs text-primary-foreground/70">Certified Experts</p>
                </div>
                <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl">
                  <Users className="w-6 h-6 mx-auto mb-2 text-primary-foreground/90" />
                  <p className="text-xs text-primary-foreground/70">10K+ Clients</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="hidden lg:block relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image src="/images/consultation-doctor.jpg" alt="Doctor consultation" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-white text-foreground p-4 rounded-xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">100% Free</p>
                    <p className="text-xs text-muted-foreground">No Obligation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main Form - Takes 2 columns */}
            <div className="lg:col-span-2">
              <BookingForm />
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              {/* What to Expect */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">What to Expect</h3>
                <ul className="space-y-4">
                  {[
                    { text: "Complimentary 30-minute consultation", icon: Clock },
                    { text: "Personalized treatment recommendations", icon: CheckCircle },
                    { text: "Detailed cost and timeline discussion", icon: Calendar },
                    { text: "No obligation to proceed", icon: Shield },
                  ].map((item) => (
                    <li key={item.text} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm text-muted-foreground pt-1">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prefer to Call */}
              <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-4">Prefer to Call?</h3>
                <div className="space-y-3">
                  {contactInfo.phones.slice(0, 2).map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="flex items-center gap-3 text-primary hover:text-primary/80 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Phone className="w-4 h-4" />
                      </div>
                      <span className="font-medium">{phone}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Opening Hours */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Opening Hours</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Monday - Saturday</span>
                    <span className="font-medium text-foreground">10:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium text-foreground">By Appointment</span>
                  </div>
                </div>
              </div>

              {/* Locations */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Our Locations</h3>
                </div>
                <div className="space-y-4">
                  {contactInfo.locations.map((location) => (
                    <div key={location.name} className="pb-4 border-b border-border last:border-0 last:pb-0">
                      <p className="font-medium text-foreground text-sm mb-1">{location.name}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{location.address}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
