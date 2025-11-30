"use client"

import type React from "react"

import { useState } from "react"
import { Calendar, User, FileText, ChevronRight, ChevronLeft, Check, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

type Step = "service" | "datetime" | "details" | "confirm"

const steps: { id: Step; label: string; icon: React.ElementType }[] = [
  { id: "service", label: "Service", icon: Sparkles },
  { id: "datetime", label: "Date & Time", icon: Calendar },
  { id: "details", label: "Your Details", icon: User },
  { id: "confirm", label: "Confirm", icon: Check },
]

const services = [
  { id: "hair", label: "Hair Treatments", description: "Transplantation, PRP, GFC therapy" },
  { id: "skin", label: "Skin Treatments", description: "Acne, anti-aging, rejuvenation" },
  { id: "laser", label: "Laser Treatments", description: "Hair removal, skin resurfacing" },
  { id: "weight-loss", label: "Weight Loss", description: "CoolSculpting, body contouring" },
  { id: "makeup", label: "Semi-Permanent Makeup", description: "Microblading, lip enhancement" },
  { id: "body", label: "Body Contouring Surgery", description: "Tummy tuck, arm lift" },
  { id: "breast", label: "Breast Surgery", description: "Augmentation, reduction" },
  { id: "men", label: "Cosmetic Surgery for Men", description: "Gynecomastia, liposuction" },
  { id: "gynecology", label: "Cosmetic Gynecology", description: "Vaginoplasty, hymenoplasty" },
  { id: "facial", label: "Facial Surgery", description: "Rhinoplasty, facelift" },
  { id: "morpheus8", label: "Morpheus8", description: "RF microneedling treatment" },
]

const locations = [
  { id: "banjara-hills", label: "Banjara Hills", address: "Road No. 1, Banjara Hills" },
  { id: "vijayawada", label: "Vijayawada", address: "Eluru Road, Seetharampuram" },
  { id: "manikonda", label: "Manikonda", address: "Lanco Hills Road, Manikonda" },
]

const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
]

export default function BookingForm() {
  const [currentStep, setCurrentStep] = useState<Step>("service")
  const [formData, setFormData] = useState({
    service: "",
    location: "",
    date: "",
    time: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    notes: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id)
    }
  }

  const prevStep = () => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id)
    }
  }

  const handleSubmit = () => {
    // Here you would typically send the data to your backend
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
  }

  const canProceed = () => {
    switch (currentStep) {
      case "service":
        return formData.service && formData.location
      case "datetime":
        return formData.date && formData.time
      case "details":
        return formData.firstName && formData.lastName && formData.email && formData.phone
      case "confirm":
        return true
      default:
        return false
    }
  }

  // Generate calendar dates for current month
  const generateCalendarDays = () => {
    const today = new Date()
    const days = []
    for (let i = 0; i < 28; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      days.push(date)
    }
    return days
  }

  const calendarDays = generateCalendarDays()

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0]
  }

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })
  }

  if (isSubmitted) {
    return (
      <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Booking Confirmed!</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Thank you for booking with Amista. We&apos;ve sent a confirmation email to{" "}
          <span className="font-medium text-foreground">{formData.email}</span>
        </p>
        <div className="bg-muted/30 rounded-xl p-6 max-w-md mx-auto text-left space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service</span>
            <span className="font-medium text-foreground">
              {services.find((s) => s.id === formData.service)?.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Location</span>
            <span className="font-medium text-foreground">
              {locations.find((l) => l.id === formData.location)?.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date</span>
            <span className="font-medium text-foreground">{formatDisplayDate(formData.date)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Time</span>
            <span className="font-medium text-foreground">{formData.time}</span>
          </div>
        </div>
        <button
          onClick={() => {
            setIsSubmitted(false)
            setCurrentStep("service")
            setFormData({
              service: "",
              location: "",
              date: "",
              time: "",
              firstName: "",
              lastName: "",
              email: "",
              phone: "",
              notes: "",
            })
          }}
          className="mt-8 px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors font-medium"
        >
          Book Another Consultation
        </button>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {/* Progress Header */}
      <div className="bg-muted/30 border-b border-border p-4 md:p-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isActive = step.id === currentStep
            const isCompleted = index < currentStepIndex
            const Icon = step.icon

            return (
              <div key={step.id} className="flex items-center">
                <button
                  onClick={() => index < currentStepIndex && setCurrentStep(step.id)}
                  disabled={index > currentStepIndex}
                  className={cn(
                    "flex items-center gap-2 transition-all",
                    index <= currentStepIndex ? "cursor-pointer" : "cursor-not-allowed opacity-50",
                  )}
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                      isCompleted
                        ? "bg-primary text-primary-foreground"
                        : isActive
                          ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <span
                    className={cn(
                      "hidden sm:block text-sm font-medium transition-colors",
                      isActive ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {step.label}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "w-8 md:w-16 h-0.5 mx-2 md:mx-4 transition-colors",
                      index < currentStepIndex ? "bg-primary" : "bg-border",
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="p-6 md:p-8">
        {/* Step 1: Service Selection */}
        {currentStep === "service" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Select Your Service</h2>
              <p className="text-muted-foreground text-sm">Choose the treatment category you&apos;re interested in</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => updateFormData("service", service.id)}
                  className={cn(
                    "p-4 rounded-xl border text-left transition-all",
                    formData.service === service.id
                      ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                      : "border-border hover:border-primary/50 hover:bg-muted/30",
                  )}
                >
                  <p className="font-medium text-foreground">{service.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{service.description}</p>
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="text-lg font-semibold text-foreground mb-2">Select Location</h3>
              <p className="text-muted-foreground text-sm mb-4">Choose your preferred clinic location</p>
              <div className="grid sm:grid-cols-3 gap-3">
                {locations.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => updateFormData("location", location.id)}
                    className={cn(
                      "p-4 rounded-xl border text-left transition-all",
                      formData.location === location.id
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                        : "border-border hover:border-primary/50 hover:bg-muted/30",
                    )}
                  >
                    <p className="font-medium text-foreground">{location.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{location.address}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time Selection */}
        {currentStep === "datetime" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Choose Date & Time</h2>
              <p className="text-muted-foreground text-sm">Select your preferred appointment slot</p>
            </div>

            {/* Calendar */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Select Date</h3>
              <div className="grid grid-cols-7 gap-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
                {/* Add empty cells for alignment */}
                {Array.from({ length: calendarDays[0].getDay() }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {calendarDays.map((date) => {
                  const dateStr = formatDate(date)
                  const isSelected = formData.date === dateStr
                  const isToday = formatDate(new Date()) === dateStr
                  const isSunday = date.getDay() === 0

                  return (
                    <button
                      key={dateStr}
                      onClick={() => !isSunday && updateFormData("date", dateStr)}
                      disabled={isSunday}
                      className={cn(
                        "aspect-square rounded-lg text-sm font-medium transition-all flex items-center justify-center",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : isToday
                            ? "bg-primary/10 text-primary border border-primary/30"
                            : isSunday
                              ? "text-muted-foreground/40 cursor-not-allowed"
                              : "hover:bg-muted text-foreground",
                      )}
                    >
                      {date.getDate()}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Select Time</h3>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => updateFormData("time", time)}
                    className={cn(
                      "py-2 px-3 rounded-lg text-xs font-medium transition-all",
                      formData.time === time
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted hover:bg-muted/80 text-foreground",
                    )}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Summary */}
            {formData.date && formData.time && (
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                <p className="text-sm text-muted-foreground">Your appointment</p>
                <p className="font-medium text-foreground">
                  {formatDisplayDate(formData.date)} at {formData.time}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Personal Details */}
        {currentStep === "details" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Your Details</h2>
              <p className="text-muted-foreground text-sm">Please provide your contact information</p>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => updateFormData("firstName", e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                    placeholder="Enter your first name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => updateFormData("lastName", e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                    placeholder="Enter your last name"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-foreground mb-2">
                  Additional Notes <span className="text-muted-foreground font-normal">(Optional)</span>
                </label>
                <textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => updateFormData("notes", e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow resize-none"
                  placeholder="Tell us about your concerns or goals..."
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {currentStep === "confirm" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Confirm Your Booking</h2>
              <p className="text-muted-foreground text-sm">Please review your appointment details</p>
            </div>

            <div className="space-y-4">
              {/* Booking Summary */}
              <div className="bg-muted/30 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Service</p>
                    <p className="font-medium text-foreground">
                      {services.find((s) => s.id === formData.service)?.label}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date & Time</p>
                    <p className="font-medium text-foreground">
                      {formatDisplayDate(formData.date)} at {formData.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-foreground">
                      {locations.find((l) => l.id === formData.location)?.label}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {locations.find((l) => l.id === formData.location)?.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Contact Details</p>
                    <p className="font-medium text-foreground">
                      {formData.firstName} {formData.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">{formData.email}</p>
                    <p className="text-sm text-muted-foreground">{formData.phone}</p>
                  </div>
                </div>

                {formData.notes && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-1">Additional Notes</p>
                    <p className="text-sm text-foreground">{formData.notes}</p>
                  </div>
                )}
              </div>

              {/* Terms */}
              <p className="text-xs text-muted-foreground">
                By confirming this booking, you agree to our cancellation policy. You may reschedule or cancel your
                appointment up to 24 hours before the scheduled time.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <button
            onClick={prevStep}
            disabled={currentStepIndex === 0}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all",
              currentStepIndex === 0
                ? "opacity-50 cursor-not-allowed text-muted-foreground"
                : "text-foreground hover:bg-muted",
            )}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          {currentStep === "confirm" ? (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors font-medium"
            >
              Confirm Booking
              <Check className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all",
                canProceed()
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground cursor-not-allowed",
              )}
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
