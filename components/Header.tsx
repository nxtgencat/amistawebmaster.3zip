"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { Menu, X, ChevronDown, ChevronRight, Phone } from "lucide-react"
import { servicesNavigation, contactInfo } from "../data/content"
import { cn } from "@/lib/utils"

type ServiceCategory = keyof typeof servicesNavigation

const serviceCategories: ServiceCategory[] = [
  "hair",
  "laser",
  "skin",
  "weightLoss",
  "semiPermanentMakeup",
  "bodyContouring",
  "breastSurgery",
  "cosmeticMen",
  "cosmeticGynecology",
  "facialSurgery",
  "morpheus8",
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [megamenuOpen, setMegamenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("hair")
  const [mobileExpandedCategory, setMobileExpandedCategory] = useState<string | null>(null)
  const megamenuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Close megamenu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        megamenuRef.current &&
        !megamenuRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setMegamenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Close mobile menu on escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
        setMegamenuOpen(false)
      }
    }
    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  const currentService = servicesNavigation[activeCategory]

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border">
        {/* Top Banner - Desktop Only */}
        <div className="hidden lg:block bg-primary text-primary-foreground py-2">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-6">
                <a
                  href={`tel:${contactInfo.phones[0]}`}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{contactInfo.phones[0]}</span>
                </a>
                <a
                  href={`tel:${contactInfo.phones[1]}`}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{contactInfo.phones[1]}</span>
                </a>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <span>Banjara Hills | Vijayawada | Manikonda</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0" aria-label="Amista - Home">
              <Image
                src="/logo.svg"
                alt="Amista Cosmetology Clinic"
                width={140}
                height={45}
                className="object-contain w-28 sm:w-32 lg:w-36 h-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              <Link href="/" className="px-4 py-2 text-foreground hover:text-primary transition-colors font-medium">
                Home
              </Link>

              {/* Services Megamenu Trigger */}
              <div className="relative">
                <button
                  ref={triggerRef}
                  onClick={() => setMegamenuOpen(!megamenuOpen)}
                  onMouseEnter={() => setMegamenuOpen(true)}
                  className={cn(
                    "flex items-center gap-1 px-4 py-2 font-medium transition-colors",
                    megamenuOpen ? "text-primary" : "text-foreground hover:text-primary",
                  )}
                  aria-expanded={megamenuOpen}
                  aria-haspopup="true"
                >
                  Services
                  <ChevronDown
                    className={cn("w-4 h-4 transition-transform", megamenuOpen && "rotate-180")}
                    aria-hidden="true"
                  />
                </button>

                {/* Megamenu */}
                {megamenuOpen && (
                  <div
                    ref={megamenuRef}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[900px] bg-card border border-border rounded-xl shadow-xl overflow-hidden"
                    onMouseLeave={() => setMegamenuOpen(false)}
                    role="menu"
                    aria-label="Services menu"
                  >
                    <div className="flex">
                      {/* Categories List */}
                      <div className="w-64 bg-muted/50 border-r border-border py-4">
                        <div className="px-4 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Categories
                        </div>
                        {serviceCategories.map((category) => (
                          <button
                            key={category}
                            onMouseEnter={() => setActiveCategory(category)}
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                              "w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between",
                              activeCategory === category
                                ? "bg-primary text-primary-foreground"
                                : "text-foreground hover:bg-muted",
                            )}
                            role="menuitem"
                          >
                            {servicesNavigation[category].label}
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        ))}
                      </div>

                      {/* Treatments List */}
                      <div className="flex-1 p-6">
                        <h3 className="text-lg font-normal text-foreground mb-4 heading-display">
                          {currentService.label}
                        </h3>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                          {currentService.conditions && (
                            <div className="mb-4">
                              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                                Conditions
                              </div>
                              {currentService.conditions.map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className="block py-1.5 text-sm text-foreground hover:text-primary transition-colors"
                                  role="menuitem"
                                  onClick={() => setMegamenuOpen(false)}
                                >
                                  {item.name}
                                </Link>
                              ))}
                            </div>
                          )}
                          <div>
                            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                              Treatments
                            </div>
                            {currentService.treatments.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="block py-1.5 text-sm text-foreground hover:text-primary transition-colors"
                                role="menuitem"
                                onClick={() => setMegamenuOpen(false)}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className="px-4 py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Contact
              </Link>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/book"
                className="px-6 py-2.5 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors font-medium shadow-sm"
              >
                Book Consultation
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex items-center justify-center w-10 h-10 text-foreground hover:bg-muted rounded-lg transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[9999]" aria-modal="true" role="dialog">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Full-screen mobile menu panel */}
          <div className="absolute inset-0 bg-background overflow-y-auto">
            {/* Mobile Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-4 h-16 bg-background border-b border-border">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} aria-label="Amista - Home">
                <Image
                  src="/logo.svg"
                  alt="Amista Cosmetology Clinic"
                  width={120}
                  height={40}
                  className="object-contain"
                />
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-10 h-10 text-foreground hover:bg-muted rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Navigation Content */}
            <nav className="p-4 space-y-1" aria-label="Mobile navigation">
              <Link
                href="/"
                className="flex items-center px-4 py-4 text-lg text-foreground hover:bg-muted rounded-xl transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>

              {/* Mobile Services Accordion */}
              <div className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setMobileExpandedCategory(mobileExpandedCategory === "services" ? null : "services")}
                  className="w-full flex items-center justify-between px-4 py-4 text-lg text-foreground hover:bg-muted transition-colors font-medium"
                  aria-expanded={mobileExpandedCategory === "services"}
                >
                  Services
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 transition-transform duration-200",
                      mobileExpandedCategory === "services" && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>

                {mobileExpandedCategory === "services" && (
                  <div className="bg-muted/30 border-t border-border">
                    {serviceCategories.map((category) => (
                      <div key={category} className="border-b border-border last:border-b-0">
                        <button
                          onClick={() =>
                            setMobileExpandedCategory(mobileExpandedCategory === category ? "services" : category)
                          }
                          className="w-full flex items-center justify-between px-6 py-3 text-foreground hover:bg-muted transition-colors"
                          aria-expanded={mobileExpandedCategory === category}
                        >
                          <span className="text-sm font-medium">{servicesNavigation[category].label}</span>
                          <ChevronRight
                            className={cn(
                              "w-4 h-4 transition-transform duration-200",
                              mobileExpandedCategory === category && "rotate-90",
                            )}
                            aria-hidden="true"
                          />
                        </button>

                        {mobileExpandedCategory === category && (
                          <div className="bg-muted/50 py-2">
                            {servicesNavigation[category].treatments.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="block px-8 py-2.5 text-sm text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className="flex items-center px-4 py-4 text-lg text-foreground hover:bg-muted rounded-xl transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="flex items-center px-4 py-4 text-lg text-foreground hover:bg-muted rounded-xl transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>

              {/* Mobile Contact Info */}
              <div className="pt-6 mt-4 border-t border-border">
                <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Contact Us
                </p>
                <a
                  href={`tel:${contactInfo.phones[0]}`}
                  className="flex items-center gap-3 px-4 py-3 text-primary hover:bg-muted rounded-xl transition-colors"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span className="font-medium">{contactInfo.phones[0]}</span>
                </a>
                <a
                  href={`tel:${contactInfo.phones[1]}`}
                  className="flex items-center gap-3 px-4 py-3 text-primary hover:bg-muted rounded-xl transition-colors"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span className="font-medium">{contactInfo.phones[1]}</span>
                </a>
              </div>

              {/* Mobile CTA */}
              <div className="pt-6">
                <Link
                  href="/book"
                  className="flex items-center justify-center w-full px-6 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors font-medium text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book Free Consultation
                </Link>
              </div>

              {/* Locations */}
              <div className="pt-6 pb-8">
                <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Our Locations
                </p>
                <p className="px-4 text-sm text-muted-foreground">Banjara Hills | Vijayawada | Manikonda</p>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
