// ============================================================
// NISIT CARE HOMES — SITE CONSTANTS
// All verified business data. Do not add unverified information.
// ============================================================

export const SITE_CONFIG = {
  name: 'Nisit Care Homes Inc.',
  tagline: 'Where Compassion Meets Excellence',
  description:
    'A trusted disability and family support agency providing personalized, compassionate care for children, adults, and seniors in Calgary, Alberta. Proudly serving PDD, FSCD, and private pay families.',
  url: 'https://nisitcare.ca',
  locale: 'en-CA',
  location: {
    address: '163 Falwood Way NE',
    city: 'Calgary',
    province: 'Alberta',
    postalCode: 'T3J 1A8',
    country: 'Canada',
    full: '163 Falwood Way NE, Calgary, AB T3J 1A8',
  },
  contact: {
    // NOTE: Phone conflict flagged in CONTENT_AUDIT.md
    // Using 825-882-3404 (AB area code) consistently across all CTAs.
    // Alternate number 250-572-3404 (BC area code) found in one nav instance — requires owner confirmation.
    phone: '825-882-3404',
    phoneDisplay: '(825) 882-3404',
    phoneHref: 'tel:8258823404',
    emailPrimary: 'info@nisitcare.ca',
    emailSupport: 'support@nisitcare.ca',
    emailHref: 'mailto:info@nisitcare.ca',
  },
} as const

// ============================================================
// NAVIGATION
// ============================================================

export const NAV_ITEMS = [
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    mega: true,
    children: [
      {
        category: 'Care Services',
        items: [
          { label: 'Daily Care Support', href: '/services/daily-care', description: 'Personal care, meal support & daily living assistance' },
          { label: 'Life Skills Coaching', href: '/services/life-skills', description: 'Building independence through practical skill development' },
          { label: 'Home & Meal Support', href: '/services/home-meal-support', description: 'Safe, nutritious home environments' },
          { label: 'Community Access', href: '/services/community-access', description: 'Meaningful participation in Calgary community life' },
          { label: 'Work & Volunteer Readiness', href: '/services/work-volunteer', description: 'Vocational preparation and meaningful engagement' },
          { label: 'Residential & Outreach', href: '/services/residential-outreach', description: '24/7 supported living and outreach services' },
        ],
      },
      {
        category: 'Who We Support',
        items: [
          { label: 'Children & Youth', href: '/children-youth', description: 'FSCD-supported care for children and families' },
          { label: 'Adults', href: '/adult-support', description: 'Independence-focused support for adults with disabilities' },
          { label: 'Seniors', href: '/senior-care', description: 'Compassionate support for seniors in Calgary' },
        ],
      },
    ],
  },
  {
    label: 'Funding',
    href: '/funding',
  },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
] as const

// ============================================================
// SERVICES
// ============================================================

export const SERVICES = [
  {
    id: 'daily-care',
    title: 'Daily Care Support',
    shortTitle: 'Daily Care',
    href: '/services/daily-care',
    icon: 'heart',
    tagline: 'Present for every moment that matters.',
    description:
      'Compassionate daily living assistance including personal care routines, hygiene support, medication reminders, and the dignified hands-on help that makes each day comfortable and confident.',
    forWho: ['Adults with developmental disabilities', 'Seniors requiring assistance', 'Individuals supported through PDD', 'Private pay families'],
    color: 'primary',
  },
  {
    id: 'life-skills',
    title: 'Life Skills Coaching',
    shortTitle: 'Life Skills',
    href: '/services/life-skills',
    icon: 'star',
    tagline: 'Building the capabilities that create independence.',
    description:
      'Structured, encouraging support that helps individuals develop practical everyday skills — from budgeting and cooking to scheduling and self-advocacy — at their own pace.',
    forWho: ['Children and youth with disabilities', 'Adults building independence', 'FSCD and PDD-supported individuals'],
    color: 'secondary',
  },
  {
    id: 'home-meal-support',
    title: 'Home & Meal Support',
    shortTitle: 'Home Support',
    href: '/services/home-meal-support',
    icon: 'home',
    tagline: 'Home should feel like home.',
    description:
      'Support with household routines including nutritious meal preparation, home organization, laundry, and the everyday rhythms that create comfort, safety, and wellbeing.',
    forWho: ['Individuals in supported living arrangements', 'Seniors', 'Adults with disabilities'],
    color: 'warm',
  },
  {
    id: 'community-access',
    title: 'Community Access',
    shortTitle: 'Community',
    href: '/services/community-access',
    icon: 'users',
    tagline: 'Calgary is for everyone.',
    description:
      'Supported participation in Calgary\'s community — recreational activities, social connections, cultural events, shopping, appointments and the everyday outings that create a full life.',
    forWho: ['Adults and youth with developmental disabilities', 'PDD-supported individuals', 'Anyone seeking greater community inclusion'],
    color: 'primary',
  },
  {
    id: 'work-volunteer',
    title: 'Work & Volunteer Readiness',
    shortTitle: 'Work & Volunteer',
    href: '/services/work-volunteer',
    icon: 'briefcase',
    tagline: 'Everyone has something meaningful to contribute.',
    description:
      'Practical preparation for employment and volunteering — developing workplace skills, exploring opportunities, building confidence and supporting meaningful engagement in the broader community.',
    forWho: ['Young adults with disabilities', 'Individuals seeking employment readiness', 'PDD-supported adults'],
    color: 'secondary',
  },
  {
    id: 'residential-outreach',
    title: 'Residential & Outreach Support',
    shortTitle: 'Residential',
    href: '/services/residential-outreach',
    icon: 'shield',
    tagline: 'Supported living, on your terms.',
    description:
      '24/7 support in structured, safe, and caring home environments combined with outreach services that meet individuals where they are — at home, in care, or in the community.',
    forWho: ['Adults requiring 24/7 residential support', 'PDD-funded individuals', 'Families exploring supported living options'],
    color: 'warm',
  },
] as const

// ============================================================
// WHO WE SUPPORT (LIFE STAGES)
// ============================================================

export const LIFE_STAGES = [
  {
    id: 'children-youth',
    title: 'Children & Youth',
    href: '/children-youth',
    headline: 'Every child deserves the chance to flourish.',
    description:
      'We support children and youth with disabilities and their families through FSCD and private pay arrangements. Our person-centred approach meets each child where they are — nurturing confidence, skills, and joy at every stage of childhood.',
    image: '/images/children-youth.jpg',
    imageAlt: 'Children playing joyfully together with a caring support worker',
    funding: ['FSCD', 'Private Pay'],
    color: '#ff8648',
    bg: '#fff8f3',
  },
  {
    id: 'adults',
    title: 'Adults',
    href: '/adult-support',
    headline: 'Independence is more than a goal — it\'s a right.',
    description:
      'Our adult support services focus on meaningful independence, community connection, and self-determination. Whether through PDD funding or private arrangements, we build support plans around the person — not the other way around.',
    image: '/images/adult-independence.jpg',
    imageAlt: 'Young adult confidently cooking in a modern kitchen with caregiver support',
    funding: ['PDD', 'Private Pay'],
    color: '#065f46',
    bg: '#f0f7f4',
  },
  {
    id: 'seniors',
    title: 'Seniors',
    href: '/senior-care',
    headline: 'Dignity, companionship, and comfort — every day.',
    description:
      'We provide compassionate assistance for Calgary seniors who want to maintain their independence and quality of life. From daily support to companionship, our approach respects each person\'s history, preferences, and cultural background.',
    image: '/images/senior-care.jpg',
    imageAlt: 'Senior woman and caregiver sharing a warm moment together at home',
    funding: ['Private Pay'],
    color: '#e86630',
    bg: '#fdf8f5',
  },
] as const

// ============================================================
// FUNDING OPTIONS
// ============================================================

export const FUNDING_OPTIONS = [
  {
    id: 'pdd',
    title: 'PDD',
    fullName: 'Persons with Developmental Disabilities',
    subtitle: 'Government-funded support for eligible adults',
    description:
      'The PDD program is an Alberta government program that funds supports and services for eligible adults (18+) with developmental disabilities. It is designed to help individuals live as independently as possible and participate in community life.',
    eligibility: 'Adults 18+ in Alberta diagnosed with a developmental disability who meet program eligibility criteria.',
    cta: 'Talk to Nisit about PDD',
    color: 'secondary',
    note: 'Eligibility and funding decisions are made by Alberta Supports. Nisit provides services to individuals approved for PDD funding.',
  },
  {
    id: 'fscd',
    title: 'FSCD',
    fullName: 'Family Support for Children with Disabilities',
    subtitle: 'Support for children, youth and their families',
    description:
      'FSCD is an Alberta government program that provides financial assistance and supports to families caring for children (under 18) with disabilities. It is designed to help children participate in family and community life.',
    eligibility: 'Children under 18 in Alberta with a disability who meet program eligibility criteria.',
    cta: 'Talk to Nisit about FSCD',
    color: 'primary',
    note: 'Eligibility and funding decisions are made by Alberta Supports. Nisit provides services to families approved for FSCD funding.',
  },
  {
    id: 'private',
    title: 'Private Pay',
    fullName: 'Private Pay',
    subtitle: 'Flexible support arranged directly with Nisit',
    description:
      'Families who are not eligible for government funding, or who want support beyond what government funding covers, can arrange services directly with Nisit on a private pay basis. We work with you to design support that fits your family\'s needs and budget.',
    eligibility: 'Open to any individual or family seeking disability and care support services.',
    cta: 'Talk to Nisit about private care',
    color: 'warm',
    note: 'Contact us to discuss options, availability, and pricing.',
  },
] as const

// ============================================================
// WHY NISIT DIFFERENTIATORS
// ============================================================

export const WHY_NISIT = [
  {
    id: 'person-centred',
    icon: 'user-circle',
    title: 'Person-Centred Support',
    description:
      'Every support plan is built around the individual — their goals, preferences, strengths, and life. We don\'t apply one-size-fits-all approaches.',
  },
  {
    id: 'culturally-inclusive',
    icon: 'globe',
    title: 'Culturally Inclusive Care',
    description:
      'We understand Calgary\'s diversity. Our approach is informed by cultural sensitivity and respect for each person\'s background, language and identity.',
  },
  {
    id: 'independence',
    icon: 'arrow-up-right',
    title: 'Independence Focused',
    description:
      'Our goal is always greater independence — not dependence. We support individuals in building capability, confidence, and self-determination.',
  },
  {
    id: 'family-partnership',
    icon: 'users',
    title: 'Family Partnership',
    description:
      'Families are the experts on the people they love. We collaborate closely with families as equal partners in the care journey.',
  },
  {
    id: 'community',
    icon: 'map-pin',
    title: 'Community Connection',
    description:
      'We believe genuine inclusion means real community participation — not just supervised outings. We help people build meaningful connections.',
  },
  {
    id: 'safety',
    icon: 'shield-check',
    title: 'Safety & Accountability',
    description:
      'The safety and wellbeing of every person we support is our first priority. We maintain clear accountability in everything we do.',
  },
] as const

// ============================================================
// JOURNEY STEPS
// ============================================================

export const JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Reach Out',
    description:
      'Contact us by phone, email, or through our consultation form. Tell us about the person you\'re looking for support for and what matters most to your family.',
    icon: 'message-circle',
  },
  {
    number: '02',
    title: 'Have a Conversation',
    description:
      'We\'ll take the time to listen — really listen — to understand your situation, your needs, your funding arrangement, and the kind of support that would make a difference.',
    icon: 'heart-handshake',
  },
  {
    number: '03',
    title: 'Build Your Plan',
    description:
      'Together, we\'ll design a personalized support plan that fits the individual\'s goals, your family\'s needs, and your funding arrangement. Nothing is forced.',
    icon: 'clipboard-list',
  },
  {
    number: '04',
    title: 'Begin Your Journey',
    description:
      'Support begins at a pace that feels comfortable. We check in regularly, adjust as life changes, and stay committed for as long as you need us.',
    icon: 'sunrise',
  },
] as const

// ============================================================
// FAQ
// ============================================================

export const FAQ_ITEMS = [
  {
    question: 'What is the difference between PDD and FSCD funding?',
    answer:
      'PDD (Persons with Developmental Disabilities) is an Alberta government program for eligible adults 18 and over with developmental disabilities. FSCD (Family Support for Children with Disabilities) is an Alberta government program for eligible children under 18 and their families. Both programs are administered through Alberta Supports. If you are unsure which applies to your situation, contact us — we can help you understand your options.',
  },
  {
    question: 'Can Nisit help if we don\'t have government funding?',
    answer:
      'Yes. We work with families on a private pay basis. Contact us to discuss your specific needs, our current availability, and pricing options.',
  },
  {
    question: 'What areas in Calgary does Nisit serve?',
    answer:
      'We are based in Calgary, Alberta, and serve families across the city. Contact us to discuss specific service availability in your area.',
  },
  {
    question: 'How do I start the process of getting support through Nisit?',
    answer:
      'The best first step is to reach out to us directly by phone at (825) 882-3404 or via our contact form. We\'ll have a conversation about your needs and walk you through how to get started.',
  },
  {
    question: 'Is Nisit available on evenings and weekends?',
    answer:
      'We offer residential support that operates 24 hours. For inquiries, please contact us during business hours or leave a message and we will respond as soon as possible.',
  },
  {
    question: 'Does Nisit support children and adults?',
    answer:
      'Yes. We support children and youth (through FSCD), adults with developmental disabilities (through PDD), and seniors. We also work with families on a private pay basis regardless of age.',
  },
  {
    question: 'How is Nisit different from other agencies?',
    answer:
      'We believe in person-centred, culturally inclusive support built around the individual — not a one-size-fits-all model. We take time to understand each person\'s goals, strengths, and the things that matter most to them and their family.',
  },
  {
    question: 'What types of support does Nisit provide?',
    answer:
      'Our services include daily care and personal support, life skills coaching, home and meal support, community access, work and volunteer readiness support, and residential and outreach services. Contact us to discuss which services are the right fit for your situation.',
  },
] as const

// ============================================================
// SEO METADATA TEMPLATES
// ============================================================

export const META = {
  home: {
    title: 'Nisit Care Homes Inc. — Where Compassion Meets Excellence | Calgary',
    description:
      'Personalized disability and family support services in Calgary, Alberta. Serving children, adults, and seniors through PDD, FSCD, and private pay. Call (825) 882-3404.',
  },
  about: {
    title: 'About Nisit Care Homes — Person-Centred Disability Support in Calgary',
    description:
      'Learn about Nisit Care Homes Inc., our mission, values, and person-centred approach to disability and family support in Calgary, Alberta.',
  },
  services: {
    title: 'Our Services — Disability & Family Support | Nisit Care Homes Calgary',
    description:
      'Comprehensive disability support services including daily care, life skills, community access, residential support, and more. Serving Calgary families.',
  },
  contact: {
    title: 'Contact Nisit Care Homes — Book a Free Consultation | Calgary',
    description:
      'Get in touch with Nisit Care Homes Inc. in Calgary, AB. Call (825) 882-3404 or email info@nisitcare.ca. Free consultations available.',
  },
  funding: {
    title: 'Understanding PDD, FSCD & Private Pay Funding — Nisit Care Homes Calgary',
    description:
      'Understand your care funding options in Alberta. Learn about PDD, FSCD, and private pay support arrangements. Nisit helps Calgary families navigate their options.',
  },
  faq: {
    title: 'Frequently Asked Questions — Nisit Care Homes Inc. Calgary',
    description:
      'Answers to common questions about disability support services, PDD, FSCD, private pay, and how to get started with Nisit Care Homes in Calgary.',
  },
  presentation: {
    title: 'Nisit Care Homes — Digital Experience Redesign Presentation',
    description: 'Internal presentation: redesign strategy and new digital experience for Nisit Care Homes Inc.',
  },
} as const

export const SCHEMA_ORG = {
  organization: {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Organization'],
    name: 'Nisit Care Homes Inc.',
    description:
      'A trusted disability and family support agency providing personalized care for children, adults, and seniors in Calgary, Alberta.',
    url: 'https://nisitcare.ca',
    telephone: '+18258823404',
    email: 'info@nisitcare.ca',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '163 Falwood Way NE',
      addressLocality: 'Calgary',
      addressRegion: 'Alberta',
      postalCode: 'T3J 1A8',
      addressCountry: 'CA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '51.1045',
      longitude: '-113.9815',
    },
    areaServed: {
      '@type': 'City',
      name: 'Calgary',
    },
    serviceArea: {
      '@type': 'AdministrativeArea',
      name: 'Calgary, Alberta, Canada',
    },
    knowsAbout: [
      'Disability support services',
      'PDD (Persons with Developmental Disabilities)',
      'FSCD (Family Support for Children with Disabilities)',
      'Life skills coaching',
      'Community access support',
      'Residential support',
      'Outreach support',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Care and Support Services',
    },
  },
}
