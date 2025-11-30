"use client"

import Image from "next/image"
import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react"
import { navigationLinks, contactInfo, footerServices, socialLinks, footerHeadings } from "../data/content"

const socialIcons = {
  Facebook,
  Instagram,
  Twitter,
  LinkedIn: Linkedin,
  Youtube,
}

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="Amista - Home">
              <Image
                src="/logo.svg"
                alt="Amista Cosmetology Clinic"
                width={140}
                height={45}
                className="object-contain w-40 h-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-4 text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              {footerHeadings.description}
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick links">
            <h3 className="text-base font-semibold mb-4">{footerHeadings.quickLinks}</h3>
            <ul className="space-y-2.5">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="text-base font-semibold mb-4">{footerHeadings.services}</h3>
            <ul className="space-y-2.5">
              {footerServices.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-base font-semibold mb-4">{footerHeadings.contact}</h3>
            <ul className="space-y-3">
              {contactInfo.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone}`}
                    className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  <span className="break-all">{contactInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Locations */}
        <div className="mt-10 pt-8 border-t border-primary-foreground/10">
          <h3 className="text-base font-semibold mb-6">Our Locations</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {contactInfo.locations.map((location, index) => (
              <address key={index} className="not-italic">
                <h4 className="font-semibold text-primary-foreground flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  {location.name}
                </h4>
                <p className="mt-2 text-primary-foreground/70 text-sm leading-relaxed">{location.address}</p>
              </address>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Social Links */}
          <nav aria-label="Social media links">
            <ul className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const IconComponent = socialIcons[link.platform as keyof typeof socialIcons]
                return (
                  <li key={link.platform}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                      aria-label={link.platform}
                    >
                      <IconComponent className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Amista Clinics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
