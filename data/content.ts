// Navigation and Services Data Structure
export const servicesNavigation = {
  hair: {
    label: "Hair",
    conditions: [
      { name: "Dandruff Treatment", href: "/services/hair/dandruff" },
      { name: "Hair Fall", href: "/services/hair/hair-fall" },
    ],
    treatments: [
      { name: "Hair Transplantation", href: "/services/hair/transplantation" },
      { name: "QR 678 Treatment", href: "/services/hair/qr678" },
      { name: "GFC Hair Treatment", href: "/services/hair/gfc" },
      { name: "PRP Treatment", href: "/services/hair/prp" },
      { name: "Stem Cell / Exosomes Therapy", href: "/services/hair/stem-cell" },
    ],
  },
  laser: {
    label: "Laser",
    conditions: [{ name: "Unwanted Hair (LHR)", href: "/services/laser/unwanted-hair" }],
    treatments: [
      { name: "Full Body Laser Hair Reduction", href: "/services/laser/full-body" },
      { name: "Upper Lip Hair Reduction", href: "/services/laser/upper-lip" },
      { name: "Facial Hair Reduction", href: "/services/laser/facial" },
      { name: "Underarm Laser Hair Reduction", href: "/services/laser/underarm" },
      { name: "Bikini Hair Reduction", href: "/services/laser/bikini" },
      { name: "Leg Hair Reduction", href: "/services/laser/leg" },
      { name: "Back & Chest Hair Reduction", href: "/services/laser/back-chest" },
      { name: "Hands Hair Reduction", href: "/services/laser/hands" },
      { name: "Beard Line Shaping", href: "/services/laser/beard-shaping" },
    ],
  },
  weightLoss: {
    label: "Weight Loss",
    conditions: [
      { name: "Inch Loss / Targeted Slimming", href: "/services/weight-loss/inch-loss" },
      { name: "Cryolipolysis / CoolSculpting", href: "/services/weight-loss/coolsculpting" },
      { name: "Bust Enhancement", href: "/services/weight-loss/bust-enhancement" },
      { name: "Bust Reduction", href: "/services/weight-loss/bust-reduction" },
      { name: "Double Chin Reduction (HIFU)", href: "/services/weight-loss/double-chin" },
    ],
    treatments: [
      { name: "RF Treatment", href: "/services/weight-loss/rf" },
      { name: "Lipolytic Injections", href: "/services/weight-loss/lipolytic" },
    ],
  },
  skin: {
    label: "Skin",
    conditions: [
      { name: "Acne", href: "/services/skin/acne" },
      { name: "Acne Scars", href: "/services/skin/acne-scars" },
      { name: "Open Pores", href: "/services/skin/open-pores" },
      { name: "Face Hydration", href: "/services/skin/hydration" },
      { name: "Neck Lines", href: "/services/skin/neck-lines" },
      { name: "Stretch Marks", href: "/services/skin/stretch-marks" },
      { name: "Uneven Skin Tone", href: "/services/skin/uneven-tone" },
      { name: "Dark Circles", href: "/services/skin/dark-circles" },
      { name: "Sensitive Red Skin (Rosacea)", href: "/services/skin/rosacea" },
      { name: "Pigmentation", href: "/services/skin/pigmentation" },
      { name: "Mole Removal", href: "/services/skin/mole-removal" },
      { name: "Wart Removal", href: "/services/skin/wart-removal" },
      { name: "Skin Tag Removal", href: "/services/skin/skin-tag" },
      { name: "Tattoo Removal", href: "/services/skin/tattoo-removal" },
      { name: "Face Wrinkles", href: "/services/skin/wrinkles" },
      { name: "Dull Skin / Skin Brightening", href: "/services/skin/brightening" },
      { name: "Underarm Sweating", href: "/services/skin/sweating" },
    ],
    treatments: [
      { name: "Aging Skin Treatment", href: "/services/skin/aging" },
      { name: "Skin Boosters", href: "/services/skin/boosters" },
      { name: "Medifacials", href: "/services/skin/medifacials" },
      { name: "Mesotherapy", href: "/services/skin/mesotherapy" },
      { name: "Hand Rejuvenation", href: "/services/skin/hand-rejuvenation" },
      { name: "Full Body Whitening (IV Drips)", href: "/services/skin/iv-drips" },
      { name: "Skin Tightening – Thread Lift", href: "/services/skin/thread-lift" },
    ],
  },
  semiPermanentMakeup: {
    label: "Semi-Permanent Makeup",
    treatments: [
      { name: "Lip Colour Enhancement", href: "/services/makeup/lip-enhancement" },
      { name: "Lip Colour Correction", href: "/services/makeup/lip-correction" },
      { name: "Eyebrow Nanoblading", href: "/services/makeup/nanoblading" },
      { name: "Eyebrow Microblading", href: "/services/makeup/microblading" },
      { name: "Eyebrow Shading", href: "/services/makeup/eyebrow-shading" },
      { name: "Eyebrow Tinting", href: "/services/makeup/eyebrow-tinting" },
      { name: "Ombre Brows", href: "/services/makeup/ombre-brows" },
      { name: "Eyebrow Lamination", href: "/services/makeup/lamination" },
      { name: "Combination Brows", href: "/services/makeup/combination-brows" },
      { name: "BB Glow", href: "/services/makeup/bb-glow" },
      { name: "CC Glow", href: "/services/makeup/cc-glow" },
      { name: "Beauty Spot Creation", href: "/services/makeup/beauty-spot" },
    ],
  },
  bodyContouring: {
    label: "Body Contouring Surgery",
    treatments: [
      { name: "Abdominoplasty / Tummy Tuck", href: "/services/body/tummy-tuck" },
      { name: "Arm Liposuction / Arm Lift", href: "/services/body/arm-lift" },
      { name: "Buttock Augmentation", href: "/services/body/buttock-augmentation" },
      { name: "Calf Augmentation / Implants", href: "/services/body/calf-augmentation" },
    ],
  },
  breastSurgery: {
    label: "Breast Surgery",
    treatments: [
      { name: "Breast Augmentation", href: "/services/breast/augmentation" },
      { name: "Axillary Breast Correction", href: "/services/breast/axillary" },
      { name: "Breast Fat Grafting", href: "/services/breast/fat-grafting" },
    ],
  },
  cosmeticMen: {
    label: "Cosmetic Surgery for Men",
    treatments: [
      { name: "Abdominoplasty for Men", href: "/services/men/abdominoplasty" },
      { name: "Circumcision", href: "/services/men/circumcision" },
      { name: "Gynecomastia / Male Breast Reduction", href: "/services/men/gynecomastia" },
      { name: "Liposuction", href: "/services/men/liposuction" },
      { name: "Blepharoplasty", href: "/services/men/blepharoplasty" },
    ],
  },
  cosmeticGynecology: {
    label: "Cosmetic Gynecology",
    treatments: [
      { name: "Hymenoplasty", href: "/services/gynecology/hymenoplasty" },
      { name: "Vaginoplasty / Vaginal Tightening", href: "/services/gynecology/vaginoplasty" },
    ],
  },
  facialSurgery: {
    label: "Facial Cosmetic Surgery",
    treatments: [
      { name: "Blepharoplasty", href: "/services/facial/blepharoplasty" },
      { name: "Buccal Fat Removal", href: "/services/facial/buccal-fat" },
      { name: "Chin Augmentation (Genioplasty)", href: "/services/facial/chin-augmentation" },
      { name: "Facelift", href: "/services/facial/facelift" },
      { name: "Lip Augmentation / Reduction", href: "/services/facial/lip-surgery" },
      { name: "Rhinoplasty / Nose Reshaping", href: "/services/facial/rhinoplasty" },
    ],
  },
  morpheus8: {
    label: "Morpheus8",
    treatments: [
      { name: "Morpheus8 Skin Resurfacing", href: "/services/morpheus8/resurfacing" },
      { name: "Morpheus8 Body Contouring", href: "/services/morpheus8/body" },
    ],
  },
}

// Hero Section Content
export const heroContent = {
  heading: "Exceptional care meets",
  subheading: "aesthetic excellence",
  description:
    "Experience world-class cosmetology treatments at Amista. From advanced dermatology and laser therapies to permanent makeup and body contouring—achieve your aesthetic goals with expert care and US-FDA approved technology.",
  buttons: {
    primary: "Explore Services",
    secondary: "Book Consultation",
  },
  stats: [
    { value: "100+", label: "Treatment Options" },
    { value: "10K+", label: "Happy Clients" },
    { value: "10+", label: "Years Experience" },
  ],
  floatingCards: {
    expertCard: {
      title: "Expert Cosmetologists",
      subtitle: "Board-Certified Specialists",
    },
    treatmentCard: {
      title: "Comprehensive Care",
      description: "Advanced skin, hair & body solutions under one roof",
      tags: ["FDA Approved", "Safe Procedures"],
    },
  },
}

// Services Section
export const servicesSection = {
  heading: "Our Expertise",
  description:
    "Comprehensive cosmetic solutions tailored to your unique needs. Expert care backed by US-FDA approved equipment and board-certified professionals.",
}

export const servicesData = [
  {
    title: "Hair Treatments",
    description:
      "Hair transplantation, PRP therapy, GFC treatment, stem cell therapy, and advanced hair regrowth solutions for healthy, voluminous hair.",
    bgColor: "#1F325C",
    textColor: "#FFFFFF",
    buttonColor: "#FFFFFF",
    image: "/images/hair-treatment-professional.jpg",
  },
  {
    title: "Skin Treatments",
    description:
      "From acne reduction to skin rejuvenation, anti-aging to pigmentation correction—comprehensive skincare solutions for radiant skin.",
    bgColor: "#E8F4F8",
    textColor: "#1F325C",
    buttonColor: "#1F325C",
    image: "/images/skin-care-treatment.jpg",
  },
  {
    title: "Laser Treatments",
    description:
      "Full body laser hair removal, facial hair reduction, beard shaping, and advanced laser therapies for smooth, flawless skin.",
    bgColor: "#FFF5E9",
    textColor: "#2C1810",
    buttonColor: "#D4845C",
    image: "/images/laser-hair-removal.jpg",
  },
  {
    title: "Weight Loss",
    description:
      "CoolSculpting, RF treatment, lipolytic injections, and targeted body slimming solutions for your ideal figure.",
    bgColor: "#E6F0E8",
    textColor: "#1A4D2E",
    buttonColor: "#4A9B6B",
    image: "/images/body-contouring-slim.jpg",
  },
  {
    title: "Semi-Permanent Makeup",
    description:
      "Microblading, lip enhancement, eyebrow shading, BB Glow, and beauty treatments for effortless, lasting beauty.",
    bgColor: "#FCE8ED",
    textColor: "#5C2236",
    buttonColor: "#D95F88",
    image: "/images/permanent-makeup-eyebrows.jpg",
  },
  {
    title: "Body Contouring",
    description:
      "Abdominoplasty, arm lift, buttock augmentation, and surgical body sculpting for transformative results.",
    bgColor: "#EDE7F6",
    textColor: "#4A148C",
    buttonColor: "#7E57C2",
    image: "/images/body-surgery-contouring.jpg",
  },
  {
    title: "Facial Surgery",
    description:
      "Rhinoplasty, facelift, blepharoplasty, chin augmentation, and facial cosmetic procedures for refined features.",
    bgColor: "#E0F2F1",
    textColor: "#004D40",
    buttonColor: "#00897B",
    image: "/images/facial-cosmetic-surgery.jpg",
  },
  {
    title: "Morpheus8",
    description:
      "Revolutionary RF microneedling for skin resurfacing, collagen stimulation, and body contouring with minimal downtime.",
    bgColor: "#2D4356",
    textColor: "#FFFFFF",
    buttonColor: "#EAF7F8",
    image: "/images/morpheus8-treatment.jpg",
  },
]

// About/Overview Section
export const aboutContent = {
  heading: "More Than a Clinic — Your Wellness Partner",
  description:
    "Welcome to Amista Cosmetology Clinic, Hyderabad's trusted destination for advanced skin, hair, and cosmetic treatments. Our team of experienced cosmo-dermatologists, aesthetic nurses, and certified therapists use US-FDA approved equipment to deliver exceptional results with the highest medical standards. With clinics in Banjara Hills, Vijayawada, and Manikonda, we bring world-class care closer to you.",
  features: [
    "Board-Certified Specialists",
    "US-FDA Approved Equipment",
    "10+ Years of Excellence",
    "10,000+ Satisfied Clients",
  ],
}

// Dual About Section (FeaturesSection)
export const dualAboutSection = {
  firstSection: {
    label: "Our Approach",
    heading: "Expert care, exceptional results",
    paragraphs: [
      "At Amista, we combine cutting-edge technology with personalized care to bring out your natural beauty. Our experienced team specializes in comprehensive treatments for skin, hair, and body.",
      "Every treatment is tailored to your unique needs, ensuring safe, effective results that boost your confidence.",
    ],
    buttonText: "Learn More",
  },
  secondSection: {
    label: "Your Journey",
    heading: "Transformation begins here",
    paragraphs: [
      "Step 1: Complimentary consultation with our specialists to create your personalized treatment strategy.",
      "Step 2: Advanced procedures performed with strict medical protocols and US-FDA approved technology.",
      "Step 3: Comprehensive aftercare with regular follow-ups to support your transformation journey.",
    ],
    buttonText: "Start Now",
  },
}

// Gallery Hero Section
export const galleryHeroSection = {
  welcomeLabel: "Welcome to Amista Cosmetology Clinic",
  heading: "Creating beautiful transformations at every stage",
  description:
    "A premier cosmetic clinic trusted by 10,000+ clients for expertise, advanced US-FDA approved technology, and personalized care across Hyderabad.",
  stats: [
    { value: "10+", label: "Years of Excellence" },
    { value: "10K+", label: "Happy Clients" },
    { value: "100+", label: "Treatment Options" },
  ],
}

// CTA Section
export const ctaContent = {
  heading: "Ready to Begin Your Transformation?",
  description:
    "Book your complimentary consultation today and discover personalized cosmetic treatments designed just for you. Expert care, advanced technology, proven results.",
  buttonText: "Book Free Consultation",
}

// Why Choose / Reviews Section
export const reviewsData = {
  heading: "Why Choose Amista",
  reasons: [
    "Board-Certified Cosmo-Dermatologists",
    "Trained & Certified Professional Therapists",
    "Advanced US-FDA Approved Equipment",
    "Strict Medical Protocols & Safety Standards",
    "Complimentary Doctor Consultation",
    "10,000+ Positive Client Reviews",
    "Convenient Locations in Hyderabad",
    "Over 100 Treatment Procedures",
  ],
  testimonials: [
    {
      name: "Priya M.",
      location: "Banjara Hills",
      review:
        "I visited Amista for acne treatment and saw remarkable results in just a few weeks. The staff is professional and the facilities are world-class. Highly recommended!",
    },
    {
      name: "Sravan P.",
      location: "Vijayawada",
      review:
        "After struggling with hair fall for years, I finally found the right solution at Amista. The PRP therapy combined with their expert guidance has transformed my confidence.",
    },
    {
      name: "Vinay S.",
      location: "Manikonda",
      review:
        "The laser hair removal treatment was completely pain-free. The dermatologist was knowledgeable and took time to explain every step. Outstanding service!",
    },
    {
      name: "Preethi K.",
      location: "Hyderabad",
      review:
        "One of the most professionally run clinics I've visited. State-of-the-art equipment and genuine care for patients. The results speak for themselves!",
    },
  ],
}

// Navigation Links
export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
]

// Contact Information
export const contactInfo = {
  phones: ["+91-7660003377", "+91-7660003381", "+91-7660003383"],
  email: "clients.amistagroup@gmail.com",
  locations: [
    {
      name: "Banjara Hills",
      address:
        "8-2-626/A, 2nd Floor, MS Tower, Road No. 1, above SBI Bank, Avenue 4, Banjara Hills, Hyderabad, Telangana - 500034",
    },
    {
      name: "Vijayawada",
      address:
        "29-28/1-32B, 2nd Floor, ICICI Bank Building, Venkateswara Complex, Eluru Road, Seetharampuram, Vijayawada, Andhra Pradesh - 520002",
    },
    {
      name: "Manikonda",
      address:
        "2nd Floor, Abhinandana Jewel, 201, Lanco Hills Road, Adjacent to SBI Bank, Manikonda, Hyderabad, Telangana - 500008",
    },
  ],
}

// Footer Services Links
export const footerServices = [
  { label: "Hair Treatments", href: "/services/hair" },
  { label: "Skin Treatments", href: "/services/skin" },
  { label: "Laser Treatments", href: "/services/laser" },
  { label: "Weight Loss", href: "/services/weight-loss" },
  { label: "Semi-Permanent Makeup", href: "/services/makeup" },
  { label: "Body Contouring", href: "/services/body" },
]

// Social Media Links
export const socialLinks = [
  { platform: "Facebook", href: "https://www.facebook.com/amistabeautyclinic" },
  { platform: "Instagram", href: "https://www.instagram.com/amistaclinics" },
  { platform: "Twitter", href: "https://twitter.com/amistaclinic" },
  { platform: "LinkedIn", href: "https://www.linkedin.com/company/amista-beauty-clinic" },
  { platform: "Youtube", href: "https://www.youtube.com/channel/UCNeTs5F7QzJkPg23kEsAp5w" },
]

// Footer Headings
export const footerHeadings = {
  brand: "Amista Cosmetology Clinic",
  description:
    "Hyderabad's premier cosmetology clinic offering 100+ advanced skin, hair & cosmetic treatments with US-FDA approved equipment and expert care.",
  quickLinks: "Quick Links",
  services: "Our Services",
  contact: "Contact Us",
}
