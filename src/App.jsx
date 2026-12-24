import React, { useEffect, useRef, useState } from 'react'
import oswalLogo from './assets/oswalgensetcarelogo.webp'
import dieselGeneratorImage from './assets/diesel-generator.webp'
import amcMaintenanceImage from './assets/amc-maintance.webp'
import emergencyRepairImage from './assets/emergency-generator-repair.webp'
import repairServicesImage from './assets/Repair & Services.webp'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BatteryCharging,
  Check,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Clock3,
  Cog,
  Fuel,
  Gauge,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Menu,
  MoveRight,
  Phone,
  PlugZap,
  Share2,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from 'lucide-react'

const BUSINESS_PHONE = '917418981555'
const BUSINESS_PHONE_DISPLAY = '+91 74189 81555'
const BUSINESS_EMAIL = 'oswalgensetcare@gmail.com'
const BUSINESS_ADDRESS = 'No. 13, 1st Street, Arulmurugan Nagar Extension, Thiruvalluvar Nagar, Keelkattalai, Chennai, Tamil Nadu 600117'

const socialProfiles = [
  {
    title: 'Facebook',
    href: 'https://www.facebook.com/p/oswal-genset-care-61575892766442/',
    color: 'bg-[#1877f2]',
    icon: <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.7V10H6.7v3h2.9v8h3.9Z" /></svg>,
  },
  {
    title: 'Instagram',
    href: 'https://www.instagram.com/oswalgensetcareogc',
    color: 'bg-gradient-to-br from-purple-600 via-pink-600 to-orange-400',
    icon: <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></svg>,
  },
  {
    title: 'X',
    href: 'https://x.com/CareOswal11855',
    color: 'bg-black',
    icon: <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" /></svg>,
  },
  {
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/oswalgensetcare/',
    color: 'bg-[#0a66c2]',
    icon: <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.06 18.34H5.1V9.1h2.96v9.24ZM6.58 7.84a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm11.76 10.5h-2.95v-4.5c0-1.07-.02-2.45-1.5-2.45-1.5 0-1.73 1.17-1.73 2.37v4.58H9.2V9.1h2.83v1.26h.04c.39-.73 1.36-1.5 2.8-1.5 3 0 3.57 1.97 3.57 4.53v4.95Z" /></svg>,
  },
  {
    title: 'YouTube',
    href: 'https://www.youtube.com/@oswalgensetcare-dm3wz',
    color: 'bg-[#ff0033]',
    icon: <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>,
  },
]

function SocialLinks({ className }) {
  return (
    <nav aria-label="Social media" className={className}>
      {socialProfiles.map(({ title, href, color, icon }) => (
        <a key={title} href={href} target="_blank" rel="noreferrer" aria-label={`Oswal Genset Care on ${title}`} title={title} className={`flex h-10 w-10 items-center justify-center rounded-full ${color} text-white shadow-xl transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
          {icon}
        </a>
      ))}
    </nav>
  )
}

const services = [
  {
    number: '01',
    slug: 'diesel-generator-sales',
    title: 'Diesel Generator Sales',
    description: 'Choose diesel genset options from 5 kVA to 2,250 kVA for residential, commercial and industrial applications.',
    image: dieselGeneratorImage,
    tag: '5–2,250 kVA',
  },
  {
    number: '02',
    slug: 'emergency-generator-repairs',
    title: 'Generator Repair & Services',
    description: 'Inspection, troubleshooting and maintenance support for generator faults, shutdowns and unstable output.',
    image: repairServicesImage,
    tag: 'Expert care',
  },
  {
    number: '03',
    slug: 'generator-amc-maintenance',
    title: 'AMC & Maintenance',
    description: 'Scheduled inspections and maintenance plans designed to reduce avoidable breakdowns and downtime.',
    image: amcMaintenanceImage,
    tag: 'Planned care',
  },
  {
    number: '04',
    slug: 'emergency-generator-repairs',
    title: '24/7 Emergency Repairs',
    description: 'On-call assistance for starting problems, shutdowns, unstable output and other urgent faults.',
    image: emergencyRepairImage,
    tag: 'Round-the-clock',
  },
]

const servicePages = [
  {
    slug: 'diesel-generator-sales',
    icon: Fuel,
    title: 'Diesel Generator Sales',
    description: 'Explore diesel generator options from 5 kVA to 2,250 kVA from established brands, subject to current availability.',
    headingLead: 'Reliable',
    headingAccent: 'Diesel Generator Sales',
    headingTail: 'in Chennai',
  },
  {
    slug: 'generator-rentals',
    icon: PlugZap,
    title: 'Generator Rentals',
    description: 'Send your load requirement, hire period and delivery location to check suitable rental generator availability.',
    headingLead: 'Flexible',
    headingAccent: 'Generator Rentals',
    headingTail: 'in Chennai',
  },
  {
    slug: 'generator-amc-maintenance',
    icon: ShieldCheck,
    title: 'AMC & Maintenance',
    description: 'Book routine inspections, fluid and filter checks, electrical testing and maintenance visits for your diesel generator.',
    headingLead: 'Scheduled',
    headingAccent: 'AMC & Maintenance',
    headingTail: 'in Chennai',
  },
  {
    slug: 'emergency-generator-repairs',
    icon: Wrench,
    title: '24/7 Emergency Repair',
    description: 'Report the brand, kVA rating and fault symptoms for 24/7 assistance with generator breakdown or service issues.',
    headingLead: 'Round-the-clock',
    headingAccent: 'Repair & Services Maintenance ',
    headingTail: 'in Chennai',
  },
]

const serviceMenuItems = [
  servicePages[0],
  {
    icon: Wrench,
    slug: 'emergency-generator-repairs',
    title: 'Generator Repair & Services',
    description: 'Inspection, troubleshooting and maintenance support for generator faults, shutdowns and unstable output.',
  },
  ...servicePages.slice(1),
].map((service) => ({
  ...service,
  href: `/${encodeURIComponent(service.slug)}`,
}))

const serviceAreas = [
  { slug: 'chennai', name: 'Chennai' },
  { slug: 'guindy', name: 'Guindy', region: 'Chennai, Tamil Nadu' },
  { slug: 'tambaram', name: 'Tambaram', region: 'Chennai, Tamil Nadu' },
  { slug: 'coimbatore', name: 'Coimbatore' },
  { slug: 'madurai', name: 'Madurai' },
  { slug: 'tiruchirappalli', name: 'Tiruchirappalli' },
  { slug: 'salem', name: 'Salem' },
  { slug: 'tiruppur', name: 'Tiruppur' },
  { slug: 'erode', name: 'Erode' },
  { slug: 'vellore', name: 'Vellore' },
  { slug: 'thanjavur', name: 'Thanjavur' },
  { slug: 'dindigul', name: 'Dindigul' },
  { slug: 'thoothukudi', name: 'Thoothukudi' },
  { slug: 'tirunelveli', name: 'Tirunelveli' },
  { slug: 'nagercoil', name: 'Nagercoil' },
  { slug: 'hosur', name: 'Hosur' },
  { slug: 'karur', name: 'Karur' },
  { slug: 'tiruvannamalai', name: 'Tiruvannamalai' },
  { slug: 'cuddalore', name: 'Cuddalore' },
  { slug: 'pondicherry', name: 'Pondicherry', region: 'Puducherry' },
  { slug: 'villupuram', name: 'Villupuram' },
  { slug: 'tiruvallur', name: 'Tiruvallur' },
  { slug: 'chengalpattu', name: 'Chengalpattu' },
  { slug: 'kanchipuram', name: 'Kanchipuram' },
  { slug: 'keelkattalai', name: 'Keelkattalai' },
  { slug: 'medavakkam', name: 'Medavakkam' },
  { slug: 'pallikaranai', name: 'Pallikaranai' },
  { slug: 'madipakkam', name: 'Madipakkam' },
  { slug: 'kovilambakkam', name: 'Kovilambakkam' },
  { slug: 'nanganallur', name: 'Nanganallur' },
  { slug: 'velachery', name: 'Velachery' },
  { slug: 'bengaluru', name: 'Bengaluru', region: 'Karnataka' },
  { slug: 'hyderabad', name: 'Hyderabad', region: 'Telangana' },
]

export const staticPagePaths = [
  '/',
  ...servicePages.map((service) => `/${service.slug}`),
  ...serviceAreas.map((area) => `/${area.slug}`),
]

export function getPageSeo(pathname) {
  const routeSlug = pathname.replace(/^\/+|\/+$/g, '')
  const service = servicePages.find((item) => item.slug === routeSlug)
  const area = serviceAreas.find((item) => item.slug === routeSlug)
  const unknownRoute = routeSlug && !service && !area

  if (unknownRoute) {
    return {
      title: '404 - Page Not Found | Oswal Genset Care',
      description: 'The page you requested could not be found.',
      canonical: null,
      robots: 'noindex, follow',
    }
  }

  const description = service
    ? `${service.description} Contact Oswal Genset Care to discuss your site, capacity and preferred schedule.`
    : area
      ? `Enquire about diesel generator sales, rental, AMC or repair in ${area.name}. Share your kVA, brand and fault details to check service availability in ${area.name}${area.region ? `, ${area.region}` : ', Tamil Nadu'}.`
      : 'Need generator repair, rental, sales or AMC in Chennai? Share your location, generator brand and kVA rating with Oswal Genset Care for a quote.'
  const title = service
    ? `${service.title} in Chennai & Tamil Nadu | Oswal Genset Care`
    : area
      ? `Diesel Generator Sales, Rental & Repair in ${area.name}, ${area.region || 'Tamil Nadu'} | Oswal Genset Care`
      : 'Generator Repair & AMC in Chennai | Oswal Genset Care'

  return {
    title,
    description,
    canonical: `https://enquiry.oswalgensetcare.in${routeSlug ? `/${routeSlug}` : '/'}`,
    robots: 'index, follow, max-image-preview:large',
  }
}

const brands = ['CUMMINS', 'KIRLOSKAR', 'ASHOK LEYLAND', 'MAHINDRA', 'EICHER', 'TATA', 'ESCORTS', 'GREAVES', 'KOEL']

const brandsIframeDocument = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    * { box-sizing: border-box; }
    html, body { overflow: hidden; }
    body { margin: 0; background: #0b1b2b; color: #f4f4f5; font-family: Arial, sans-serif; }
    main { padding: 40px 4vw 24px; }
    .heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 32px; }
    .intro { max-width: 760px; }
    .eyebrow { margin: 0 0 16px; color: #f47721; font-size: 13px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; }
    h1 { margin: 0; font-size: clamp(32px, 4vw, 56px); line-height: 1.1; letter-spacing: -.04em; }
    .description { margin: 18px 0 0; color: #a9bacb; font-size: 17px; line-height: 1.7; }
    .controls { display: flex; flex: 0 0 auto; gap: 10px; padding-bottom: 4px; }
    button { display: grid; width: 50px; height: 50px; place-items: center; border: 1px solid #2a435b; border-radius: 50%; background: transparent; color: #a9bacb; cursor: pointer; font-size: 22px; }
    button:hover { border-color: #249bd1; color: #249bd1; }
    .track { display: flex; gap: 16px; overflow-x: auto; scroll-behavior: smooth; scrollbar-width: none; }
    .track::-webkit-scrollbar { display: none; }
    .card { display: flex; min-width: 220px; min-height: 162px; flex: 0 0 220px; flex-direction: column; justify-content: center; padding: 24px; border: 1px solid #2a435b; border-radius: 16px; }
    .number { color: #249bd1; font-size: 12px; font-weight: 700; letter-spacing: .1em; }
    .brand { margin-top: 16px; color: #fff; font-size: 17px; font-weight: 800; }
    .caption { margin-top: 8px; color: #a9bacb; font-size: 14px; }
    @media (max-width: 600px) {
      main { padding: 20px 18px 16px; }
      .eyebrow { margin-bottom: 12px; }
      .heading { align-items: flex-start; margin-bottom: 14px; }
      h1 { font-size: 30px; }
      .description { margin-top: 12px; font-size: 14px; line-height: 1.5; }
      .controls { display: none; }
      .card { min-width: 190px; min-height: 145px; flex-basis: 190px; padding: 20px; }
    }
  </style>
</head>
<body>
  <main>
    <div class="heading">
      <div class="intro">
        <p class="eyebrow">Generator brand enquiries</p>
        <h1>Find support for your model.</h1>
        <p class="description">Send the nameplate photograph or model details to check available sales, rental and servicing options.</p>
      </div>
      <div class="controls">
        <button type="button" aria-label="Scroll brands left" onclick="document.getElementById('brand-track').scrollBy({ left: -450, behavior: 'smooth' })">&larr;</button>
        <button type="button" aria-label="Scroll brands right" onclick="document.getElementById('brand-track').scrollBy({ left: 450, behavior: 'smooth' })">&rarr;</button>
      </div>
    </div>
    <div class="track" id="brand-track" aria-label="Generator brands">
      ${brands.map((brand, index) => `<div class="card"><span class="number">BRAND ${String(index + 1).padStart(2, '0')}</span><span class="brand">${brand}</span><span class="caption">Service &amp; diagnostics</span></div>`).join('')}
    </div>
  </main>
</body>
</html>`

const steps = [
  ['01', 'Send the details', 'Tell us the generator make, kVA rating, location and current symptoms.'],
  ['02', 'Arrange a visit', 'Choose a suitable time for an inspection and fault assessment at your site.'],
  ['03', 'Approve the estimate', 'Review the proposed work and expected charges before repair begins.'],
  ['04', 'Complete the service', 'The work is carried out and the generator is tested before final handover.'],
]

const benefits = [
  { icon: Wrench, title: 'Purchase, hire and care', body: 'One point of contact for genset supply, rental and after-sales support.' },
  { icon: Clock3, title: 'Urgent service help', body: 'Call or WhatsApp for assistance with unexpected breakdown and shutdown issues.' },
  { icon: Cog, title: 'Support for varied brands', body: 'Enquiries can cover Cummins, Kirloskar, Ashok Leyland, Mahindra and other models.' },
  { icon: ShieldCheck, title: 'Planned maintenance', body: 'AMC visits can help organise recurring checks and maintenance tasks.' },
  { icon: BatteryCharging, title: 'Broad capacity range', body: 'Options span 5 kVA to 2,250 kVA, based on application and availability.' },
  { icon: Gauge, title: 'Local office support', body: 'Assistance is coordinated from Keelkattalai for Chennai and nearby locations.' },
]

const repairItems = [
  { icon: Cog, title: 'Engine and fuel checks', body: 'Assessment of starting faults, smoke, overheating, fuel flow and engine behaviour.' },
  { icon: PlugZap, title: 'Alternator and wiring', body: 'Inspection of unstable voltage, loose connections, sensors and alternator-related faults.' },
  { icon: Gauge, title: 'Control panel and AVR', body: 'Testing of monitoring panels, protection circuits, transfer controls and voltage regulation.' },
  { icon: CircleHelp, title: 'Fault tracing', body: 'Step-by-step diagnosis of alarms, unusual sounds, shutdowns and repeated operating faults.' },
]

const faqs = [
  ['What generator sizes can be requested?', 'We can discuss diesel generator requirements from 5 kVA to 2,250 kVA. The best size depends on connected load, starting load and usage pattern.'],
  ['Can you assist with specific brands?', 'Enquiries can include Cummins, Kirloskar, Ashok Leyland, Mahindra and other supported brands. Availability and service scope should be confirmed before booking.'],
  ['How do I enquire about a rental?', 'Share the required kVA, rental duration, delivery address and operating hours. Our team can check suitable options and provide a quotation.'],
  ['Do you offer AMC and urgent repair help?', 'Yes. We arrange scheduled maintenance and on-call assistance for breakdown-related issues. Contact us with the generator details and location.'],
  ['Where are your office located?', `Our office is at ${BUSINESS_ADDRESS}. Appointments are recommended for in-person consultations.`],
]

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`max-w-2xl ${light ? 'text-white' : ''}`}>
      <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-ember">{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold leading-tight tracking-[-.04em] sm:text-4xl lg:text-[46px]">{title}</h2>
      {copy && <p className={`mt-5 max-w-xl text-base leading-7 ${light ? 'text-white/65' : 'text-muted'}`}>{copy}</p>}
    </div>
  )
}

function getServiceWhatsappUrl(service) {
  const message = `Hello Oswal Genset Care, I would like to enquire about ${service}. Please share availability for my location.`
  return `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`
}

function getServicePageUrl(slug) {
  return `/${encodeURIComponent(slug)}`
}

function getAreaPageUrl(slug) {
  return `/${encodeURIComponent(slug)}`
}

function QuickEnquiryForm({ onSubmit, submitted, description, defaultService = '' }) {
  return (
    <form id="quick-enquiry" onSubmit={onSubmit} className="scroll-mt-24 rounded-2xl border border-ember/30 bg-white p-6 text-ink shadow-2xl sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-ember">Quick service enquiry</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight">Tell us what your generator needs</h2>
      </div>
      <p className="mb-5 text-sm leading-6 text-muted">{description}</p>
      <div className="grid gap-x-3 gap-y-5 sm:grid-cols-2">
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">Your name * <input required name="name" placeholder="Enter your name" className="h-14 rounded-lg border border-slate-200 px-3 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-ember focus:ring-2 focus:ring-amber-900/30" /></label>
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">Mobile number * <input required name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} title="Enter a 10-digit mobile number" placeholder="10-digit mobile number" onInput={(event) => { event.currentTarget.value = event.currentTarget.value.replace(/\D/g, '').slice(0, 10) }} className="h-14 rounded-lg border border-slate-200 px-3 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-ember focus:ring-2 focus:ring-amber-900/30" /></label>
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">City / area * <input required name="city" placeholder="Your city or area" className="h-14 rounded-lg border border-slate-200 px-3 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-ember focus:ring-2 focus:ring-amber-900/30" /></label>
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">Service required *
          <select required name="service" defaultValue={defaultService} className="h-14 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-ink outline-none transition focus:border-ember focus:ring-2 focus:ring-amber-900/30"><option value="" disabled>Select service</option><option>Generator sales</option><option>Repair & Services</option><option>Generator rental</option><option>AMC & maintenance</option><option>24/7 emergency repair</option><option>Other / not sure</option></select>
        </label>
      </div>
      <label className="mt-4 grid gap-1.5 text-xs font-semibold text-slate-300">Generator brand / capacity / requirement <textarea name="details" rows="3" placeholder="e.g. Cummins 125 kVA, for rental / purchase..." className="min-h-[92px] resize-none rounded-lg border border-slate-200 px-3 py-3 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-ember focus:ring-2 focus:ring-amber-900/30" /></label>
      <button type="submit" className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-ember text-sm font-bold text-[#111315] transition hover:brightness-110">Send enquiry on WhatsApp <ArrowRight size={16} /></button>
      {submitted && <p role="status" className="mt-3 text-center text-xs font-medium text-emerald-400">Your enquiry is ready to send to Oswal Genset Care in WhatsApp.</p>}
      <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">Opens a WhatsApp chat with Oswal Genset Care.</p>
    </form>
  )
}

function App({ initialPath }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [brandsPanelVisible, setBrandsPanelVisible] = useState(false)
  const [mobileSocialOpen, setMobileSocialOpen] = useState(false)
  const megaMenuRef = useRef(null)
  const pathname = initialPath ?? (typeof window === 'undefined' ? '/' : window.location.pathname)
  const routeSlug = pathname.replace(/^\/+|\/+$/g, '')
  const selectedService = servicePages.find((service) => service.slug === routeSlug)
  const selectedArea = serviceAreas.find((area) => area.slug === routeSlug)
  const unknownRoute = routeSlug && !selectedService && !selectedArea
  const landingPage = selectedService || selectedArea
  const breadcrumbLabel = selectedService?.title || selectedArea?.name || null
  const pageSeo = getPageSeo(pathname)
  const heroDescription = pageSeo.description
  const pageTitle = pageSeo.title

  useEffect(() => {
    document.getElementById('app-loading')?.remove()
  }, [])

  useEffect(() => {
    const targetId = window.location.hash.slice(1)
    if (!targetId) return

    document.getElementById(decodeURIComponent(targetId))?.scrollIntoView()
  }, [])

  useEffect(() => {
    const robotsMeta = document.querySelector('meta[name="robots"]')
    if (unknownRoute) {
      document.title = '404 - Page Not Found | Oswal Genset Care'
      robotsMeta?.setAttribute('content', 'noindex, follow')
      document.querySelector('link[rel="canonical"]')?.remove()
      return
    }
    robotsMeta?.setAttribute('content', 'index, follow, max-image-preview:large')
    document.title = pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', heroDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', pageTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', heroDescription)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `https://enquiry.oswalgensetcare.in${window.location.pathname}`)

    const locationKeyword = selectedArea?.name
      ? ` in ${selectedArea.name}, ${selectedArea.region || 'Tamil Nadu'}`
      : ' in Chennai and Tamil Nadu'
    document.querySelector('meta[name="keywords"]')?.setAttribute(
      'content',
      `diesel generator sales${locationKeyword}, generator rental${locationKeyword}, generator repair${locationKeyword}, DG set repair${locationKeyword}, generator AMC${locationKeyword}, emergency generator service${locationKeyword}, generator maintenance${locationKeyword}, 24 hour generator repair${locationKeyword}, 5 kVA to 2250 kVA generators${locationKeyword}, generator repair in Guindy, generator service in Tambaram, generator repair in Pondicherry, diesel generator repair in Bengaluru, generator repair in Hyderabad`,
    )

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', `https://enquiry.oswalgensetcare.in${window.location.pathname}`)
    } else {
      const canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      canonicalLink.setAttribute('href', `https://enquiry.oswalgensetcare.in${window.location.pathname}`)
      document.head.appendChild(canonicalLink)
    }
  }, [heroDescription, pageTitle, selectedArea?.name, selectedArea?.region, unknownRoute])

  useEffect(() => {
    const brandsPanel = document.getElementById('generator-brands-panel')
    if (!brandsPanel) return

    const observer = new IntersectionObserver(([entry]) => {
      setBrandsPanelVisible(entry.isIntersecting)
      if (entry.isIntersecting) setMobileSocialOpen(false)
    })
    observer.observe(brandsPanel)
    return () => observer.disconnect()
  }, [])

  function getPageSectionUrl(section) {
    return `#${section}`
  }

  useEffect(() => {
    if (!activeMegaMenu) return undefined

    function handlePointerDown(event) {
      if (!megaMenuRef.current?.contains(event.target)) setActiveMegaMenu(null)
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') setActiveMegaMenu(null)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeMegaMenu])

  function submitEnquiry(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const message = [
      'Oswal Genset Care enquiry',
      `Name: ${formData.get('name')}`,
      `Phone: ${formData.get('phone')}`,
      `City: ${formData.get('city')}`,
      `Service: ${formData.get('service')}`,
      `Details: ${formData.get('details') || 'Not provided'}`,
    ].join('\n')
    setSubmitted(true)
    window.open(`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    form.reset()
    form.querySelector('[name="city"]').value = ''
  }

  return (
    <div className="overflow-hidden">
      {unknownRoute && (
        <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-5 text-center text-white">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-ember">404 - Page not found</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold">We could not find that page.</h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/65">Return to the Oswal Genset Care homepage or call us for generator sales, rental, AMC and repair support.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="/" className="rounded-lg bg-ember px-5 py-3 text-sm font-bold text-[#111315]">Visit homepage</a>
            <a href={`tel:+${BUSINESS_PHONE}`} className="rounded-lg border border-white/20 px-5 py-3 text-sm font-bold">Call {BUSINESS_PHONE_DISPLAY}</a>
          </div>
        </div>
      )}
      {!unknownRoute && (
      <>
   

      <header className="relative z-20 border-b border-slate-100 bg-white">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href={landingPage ? '/' : '#'} className="flex items-center gap-3" aria-label="Oswal Genset Care home">
            <img src={oswalLogo} alt="Oswal Genset Care - diesel generator sales and service" width="160" height="48" fetchpriority="high" className="h-12 w-40 rounded-md bg-white object-cover" />
          </a>
          <nav ref={megaMenuRef} className="relative hidden items-center gap-2 text-xs font-semibold text-slate-600 xl:flex" onMouseLeave={() => setActiveMegaMenu(null)}>
            <a className="inline-flex items-center gap-2 rounded-lg bg-ember px-4 py-2.5 font-bold text-[#111315] transition hover:brightness-110" href={landingPage ? '/' : '#'}><Home size={15} /> Home</a>
            <div className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={activeMegaMenu === 'services'}
                aria-controls={activeMegaMenu === 'services' ? 'services-mega-menu' : undefined}
                onMouseEnter={() => setActiveMegaMenu('services')}
                onClick={() => setActiveMegaMenu('services')}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') setActiveMegaMenu('services')
                }}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${activeMegaMenu === 'services' ? 'border-ember bg-ember text-[#111315]' : 'border-slate-200 bg-[#13283d] hover:border-brand-blue/60 hover:text-brand-blue'}`}
              >
                <Cog size={15} /> Services {activeMegaMenu === 'services' ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {activeMegaMenu === 'services' && <div id="services-mega-menu" role="menu" className="absolute left-0 top-full z-50 w-[min(90vw,540px)] pt-3">
                <div className="rounded-2xl border border-brand-blue/30 bg-[#0b1b2b] p-3 shadow-2xl">
                  {serviceMenuItems.map(({ icon: Icon, title, description, href }) => <a key={title} role="menuitem" href={href} onClick={() => setActiveMegaMenu(null)} className="group flex gap-4 rounded-xl p-4 transition hover:bg-[#172f46]">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-blue/30 bg-[#172f46] text-brand-blue"><Icon size={20} /></span>
                    <span><span className="block font-display text-sm font-extrabold text-white group-hover:text-brand-blue">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-400">{description}</span></span>
                  </a>)}
                </div>
              </div>}
            </div>
            <div className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={activeMegaMenu === 'areas'}
                aria-controls={activeMegaMenu === 'areas' ? 'service-area-mega-menu' : undefined}
                onMouseEnter={() => setActiveMegaMenu('areas')}
                onClick={() => setActiveMegaMenu('areas')}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') setActiveMegaMenu('areas')
                }}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${activeMegaMenu === 'areas' ? 'border-ember bg-ember text-[#111315]' : 'border-slate-200 bg-[#13283d] hover:border-brand-blue/60 hover:text-brand-blue'}`}
              >
                <MapPin size={15} /> Service area {activeMegaMenu === 'areas' ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {activeMegaMenu === 'areas' && <div id="service-area-mega-menu" role="menu" className="absolute left-1/2 top-full z-50 w-[min(92vw,980px)] -translate-x-1/2 pt-3">
                <div className="rounded-2xl border border-brand-blue/30 bg-[#0b1b2b] p-5 shadow-2xl sm:p-7">
                  <p className="border-b border-slate-200 pb-4 text-xs font-extrabold uppercase tracking-[.15em] text-ember">Keelkattalai & Kanchipuram service locations</p>
                  <div className="grid gap-2 border-b border-slate-200 py-5 sm:grid-cols-2 lg:grid-cols-4">
                    {serviceAreas.map((area) => <a key={area.slug} role="menuitem" href={getAreaPageUrl(area.slug)} onClick={() => setActiveMegaMenu(null)} className="flex items-center gap-3 rounded-lg bg-[#13283d] px-4 py-3 text-sm font-bold text-slate-300 transition hover:bg-[#172f46] hover:text-brand-blue"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#172f46] text-brand-blue"><MapPin size={14} /></span>{area.name}</a>)}
                  </div>
                  <a role="menuitem" href={getPageSectionUrl('areas')} onClick={() => setActiveMegaMenu(null)} className="flex items-center justify-end gap-2 pt-4 text-sm font-bold text-ember hover:text-brand-blue">Ask about service availability <ArrowRight size={16} /></a>
                </div>
              </div>}
            </div>
            <a className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-[#13283d] px-4 py-2.5 transition hover:border-brand-blue/60 hover:text-brand-blue" href={getPageSectionUrl('about')}><Star size={15} /> Why Oswal</a>
            <a className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-[#13283d] px-4 py-2.5 transition hover:border-brand-blue/60 hover:text-brand-blue" href={getPageSectionUrl('faqs')}>FAQs</a>
          </nav>
          <a href={`tel:+${BUSINESS_PHONE}`} className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-[#13283d] px-4 py-3 text-sm font-bold text-white transition hover:border-brand-blue/60 hover:text-brand-blue xl:flex"><Phone size={15} /> Call</a>
          <a href="#quick-enquiry" className="hidden items-center gap-2 rounded-lg bg-ember px-5 py-3 text-sm font-bold text-[#111315] transition hover:brightness-110 sm:flex">Book service <ArrowUpRight size={16} /></a>
          <button className="rounded-lg border border-slate-200 p-2 xl:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
        {menuOpen && <nav className="absolute left-0 right-0 top-full max-h-[80vh] overflow-y-auto border-t border-slate-100 bg-white px-5 py-4 shadow-lg xl:hidden">
          <a href={getPageSectionUrl('services')} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#172f46]">All services</a>
          <details className="rounded-lg px-3 py-2"><summary className="cursor-pointer py-2 text-sm font-semibold">Services</summary><div className="grid gap-1 pl-3">{serviceMenuItems.map(({ title, href }) => <a key={title} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-[#172f46] hover:text-brand-blue">{title}</a>)}</div></details>
          <a href={getPageSectionUrl('process')} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#172f46]">How it works</a>
          <a href={getPageSectionUrl('about')} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#172f46]">Why Oswal</a>
          <details className="rounded-lg px-3 py-2"><summary className="cursor-pointer py-2 text-sm font-semibold">Service areas</summary><div className="grid gap-1 pl-3">{serviceAreas.map((area) => <a key={area.slug} href={getAreaPageUrl(area.slug)} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-[#172f46] hover:text-brand-blue">{area.name}</a>)}</div></details>
          <a href={getPageSectionUrl('faqs')} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#172f46]">FAQs</a>
          <a href="#quick-enquiry" onClick={() => setMenuOpen(false)} className="mt-1 block rounded-lg bg-ember px-3 py-3 text-center text-sm font-bold text-[#111315]">Book service</a>
        </nav>}
      </header>

      <main>
        <section className="hero-image relative isolate min-h-[710px] text-white lg:min-h-[690px]">
          <div className="mx-auto grid min-h-[710px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:min-h-[690px] lg:grid-cols-[minmax(0,1fr)_430px] lg:gap-12 lg:py-20 xl:grid-cols-[minmax(0,1fr)_540px] xl:gap-16">
            <div className="max-w-[760px]">
              <div className="mb-8 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[.08em] text-ember">
                <span className="h-1 w-8 bg-ember" />
                ★ Generator sales, services and rental  support
              </div>
              <h1 className="font-display text-[42px] font-extrabold leading-[1.08] tracking-[-.055em] sm:text-6xl lg:text-[68px]">
                {selectedService ? (
                  <>
                    {selectedService.headingLead}{' '}
                    <span className="text-ember">{selectedService.headingAccent}</span>{' '}
                    {selectedService.headingTail}
                  </>
                ) : selectedArea ? (
                  <>
                    Diesel Generator Repair &amp; Maintenance<br className="hidden sm:block" /> in <span className="text-ember">{selectedArea.name}</span>
                  </>
                ) : (
                  <>
                    Diesel Generator Repair &amp; Maintenance<br className="hidden sm:block" /> in <span className="text-ember">Chennai</span>
                  </>
                )}
              </h1>
              <p className="mt-7 max-w-[700px] text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                {selectedService || selectedArea
                  ? heroDescription
                  : 'Get help with diesel generator repair, planned servicing and maintenance contracts for homes, offices and industrial sites. Share the generator make, capacity and operating condition so our team can discuss inspection, troubleshooting or AMC options.'}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={`tel:+${BUSINESS_PHONE}`} className="inline-flex h-[56px] items-center gap-3 rounded-lg bg-ember px-6 text-sm font-extrabold text-[#111315] transition hover:brightness-110"><Phone size={17} /> Call {BUSINESS_PHONE_DISPLAY}</a>
                <a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello, I would like to enquire about generator repair and maintenance services.')}`} target="_blank" rel="noreferrer" className="inline-flex h-[56px] items-center gap-2 rounded-lg bg-emerald-500 px-6 text-sm font-extrabold text-[#071321] transition hover:bg-emerald-400"><MessageCircle size={17} /> WhatsApp Us</a>
              </div>
              <p className="mt-10 text-base leading-7 text-white/75">
                Keep your power requirements clear. <span className="font-extrabold text-ember">Our team can help with the next service step.</span>
              </p>
            </div>

            <QuickEnquiryForm
              onSubmit={submitEnquiry}
              submitted={submitted}
              description="Enter your location and generator requirement so the right support team can respond."
            />
          </div>
        </section>

        <section id="services" className="scroll-mt-20 bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <SectionHeading eyebrow="Our core services" title="A practical range of generator solutions." copy="Discuss equipment purchase, temporary rental, preventive maintenance and fault repair for a single unit or commercial site." />
              <a href="#quick-enquiry" className="mb-1 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-ink transition hover:text-ember">Discuss your requirements <MoveRight size={17} /></a>
            </div>
            <div className="mt-11 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => <article key={service.number} className="service-card group flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card">
                <div className="relative h-48 overflow-hidden bg-slate-200"><div className="service-image absolute inset-0" style={{ backgroundImage: `linear-gradient(0deg, rgba(11,27,43,.58), transparent 70%), url("${service.image}")` }} /><span className="absolute left-4 top-4 rounded-full bg-brand-blue px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0b1b2b]">{service.tag}</span></div>
                <div className="flex flex-1 flex-col p-5"><div className="mb-3 text-xs font-bold tracking-widest text-brand-blue">{service.number}</div><h3 className="font-display text-lg font-extrabold tracking-tight"><a href={getServicePageUrl(service.slug)} className="transition hover:text-brand-blue">{service.title}</a></h3><p className="mt-2 min-h-[68px] flex-1 text-sm leading-6 text-muted">{service.description}</p><a href={getServicePageUrl(service.slug)} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-ember" aria-label={`View ${service.title} details`}>View {service.title} details <ArrowRight size={15} /></a><a href={getServiceWhatsappUrl(service.title)} target="_blank" rel="noreferrer" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ember px-3 py-3 text-sm font-bold text-[#111315] transition hover:brightness-110"><MessageCircle size={16} /> Book Now (WhatsApp) <ArrowRight size={15} /></a></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="generator-brands-panel" className="overflow-hidden bg-[#0b1b2b]">
          <iframe
            title="Oswal Genset Care generator brands"
            srcDoc={brandsIframeDocument}
            className="block h-[460px] w-full border-0 sm:h-[440px]"
            scrolling="no"
            loading="lazy"
            sandbox="allow-scripts"
          />
        </section>

        <section id="process" className="scroll-mt-16 bg-ink py-16 text-white sm:py-20">
          <div className="mx-auto max-w-[1480px] px-5 sm:px-8">
            <div className="mb-12">
              <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-ember">Easy service process</p>
              <h2 className="max-w-[950px] font-display text-4xl font-extrabold leading-tight tracking-[-.04em] sm:text-5xl lg:text-[54px]">How Our Generator<br className="hidden sm:block" /> Repair & Service Works</h2>
              <p className="mt-5 text-base leading-7 text-white/65 sm:text-lg">A clear sequence from the first call to an inspected, approved and tested service outcome.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {steps.map(([number, title, body], index) => <article key={number} className="min-h-[270px] rounded-xl border border-white/10 bg-white/5 p-7 sm:p-8">
                <span className={`inline-flex h-12 min-w-14 items-center justify-center rounded-lg px-3 font-display text-xl font-extrabold text-[#0b1b2b] shadow-lg ${index % 2 === 0 ? 'bg-ember shadow-orange-500/20' : 'bg-brand-blue shadow-sky-500/20'}`}>{number}</span>
                <h3 className="mt-7 font-display text-xl font-extrabold">{title}</h3>
                <p className="mt-4 max-w-xs text-base leading-7 text-white/65">{body}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <div><SectionHeading eyebrow="Why choose Oswal" title="Local coordination for complete genset needs." copy="Oswal Genset Care provides generator sales, repair & services, rental and maintenance enquiries through a Chennai office in Keelkattalai." />
              <div className="mt-8 rounded-xl bg-cream p-5"><div className="flex gap-3"><BadgeCheck className="mt-0.5 shrink-0 text-ember" size={22} /><div><h3 className="font-display font-bold">One team, multiple requirements</h3><p className="mt-1 text-sm leading-6 text-muted">Discuss capacity selection, hire periods, routine care and repair work with the same contact point.</p></div></div></div>
            </div>
            <div className="grid gap-x-7 gap-y-8 sm:grid-cols-2">
              {benefits.map(({ icon: Icon, title, body }) => <article key={title} className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-brand-blue"><Icon size={20} /></span><div><h3 className="font-display text-base font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{body}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading eyebrow="Power solutions" title="Capacity for a wide range of requirements." copy="Choose from 5 kVA to 2,250 kVA generator solutions for homes, commercial sites and industrial operations." />
              <ul className="mt-7 grid gap-4 text-sm leading-6 text-slate-300">
                {[
                  'Diesel generator sales, repair, AMC and maintenance',
                  'Cummins, Kirloskar, Ashok Leyland and more',
                  'Annual Maintenance Contracts and servicing',
                  '24/7 emergency generator repair support',
                ].map((item) => <li key={item} className="flex items-start gap-3"><Check className="mt-1 shrink-0 text-ember" size={16} />{item}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-extrabold">Genset solutions</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {['5–2,250 kVA generators', 'Purchase & rental options', 'AMC & maintenance', '24/7 emergency repairs', 'Keelkattalai main office', 'Kanchipuram branch'].map((item) => <div key={item} className="flex min-h-14 items-center gap-3 rounded-lg border border-slate-200 bg-cream px-4 py-3 text-sm font-semibold"><span className="text-ember">✦</span>{item}</div>)}
              </div>
              <a href="#quick-enquiry" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ember">Ask about your generator <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section id="repairs" className="scroll-mt-20 bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><SectionHeading eyebrow="Maintenance & repairs" title="Support to keep your genset running." copy="Ask about scheduled AMC service or 24/7 emergency repairs for your diesel generator." /><a href="#quick-enquiry" className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-ember">Request service support <ArrowRight size={16} /></a></div>
            <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {repairItems.map(({ icon: Icon, title, body }, i) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-brand-blue"><Icon size={20} /></span><span className="text-xs font-bold tracking-widest text-slate-300">0{i + 1}</span></div><h3 className="mt-6 font-display text-lg font-extrabold">{title}</h3><p className="mt-2 min-h-[72px] text-sm leading-6 text-muted">{body}</p><a href="#quick-enquiry" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-ember">Request an assessment <ArrowRight size={14} /></a></article>)}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="rounded-2xl border border-slate-200 bg-[#13283d] p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-ember">Customer feedback</p>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Have we helped with your generator?</h2>
                  <p className="mt-3 text-sm leading-6 text-muted">Tell us how the enquiry or service was handled. You can also open our Google listing to review location details or leave your own feedback.</p>
              </div>
              <a href="https://www.google.com/maps/search/?api=1&query=Oswal+Genset+Care+Keelkattalai" target="_blank" rel="noreferrer" className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg border border-brand-blue/50 px-5 py-3 text-sm font-bold text-brand-blue transition hover:bg-brand-blue hover:text-[#0b1b2b] lg:mt-0">Find us on Google Maps <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section id="faqs" className="scroll-mt-20 bg-cream py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div><SectionHeading eyebrow="Good to know" title="Enquiry answers at a glance." copy="Use these points to prepare the details needed for a generator sale, hire or service request." /><a href={`tel:+${BUSINESS_PHONE}`} className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-ember hover:text-white"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ember"><Phone size={18} /></span>Call {BUSINESS_PHONE_DISPLAY}</a></div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map(([question, answer], i) => <div key={question} className="py-5"><button className="flex w-full items-center justify-between gap-5 text-left" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span className="font-display text-base font-bold">{question}</span><ChevronDown size={18} className={`shrink-0 text-slate-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></button>{openFaq === i && <p className="max-w-2xl pt-3 pr-7 text-sm leading-7 text-muted">{answer}</p>}</div>)}
            </div>
          </div>
        </section>

        <section id="areas" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[.2em] text-ember">Our Service Network</p>
              <h2 className="font-display text-4xl font-extrabold leading-[1.12] tracking-[-.04em] text-white sm:text-5xl lg:text-[48px]">
                Diesel Generator Repair & Services Across Tamil Nadu & Nearby Cities
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/65">
                Browse generator service locations across Tamil Nadu, Guindy and Tambaram, Pondicherry, Bengaluru and Hyderabad. Select a location to enquire about generator repair and service availability.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {serviceAreas.map((area) => (
                <a
                  key={area.slug}
                  href={getAreaPageUrl(area.slug)}
                  className="group flex min-h-[96px] min-w-0 items-center justify-center rounded-lg border border-slate-200 bg-[#13283d] px-4 text-center transition hover:-translate-y-0.5 hover:border-ember"
                >
                  <span className="min-w-0">
                    <span className={`block break-words font-display text-lg font-extrabold ${area.slug === 'kolkata' ? 'text-ember' : 'text-white'} group-hover:text-ember`}>{area.name}</span>
                    <span className="mt-2 block text-xs text-white/80">Generator repair services</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="hero-image relative isolate flex min-h-[390px] items-center justify-center py-16 text-center text-white">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <p className="mb-6 text-xs font-extrabold uppercase tracking-[.22em] text-ember sm:text-sm">Request Generator Service</p>
            <span className="mx-auto mb-5 block h-1 w-12 bg-ember" />
            <h2 className="font-display text-4xl font-extrabold leading-[1.12] tracking-[-.04em] sm:text-5xl">
              Need Emergency Generator Repair & Services <br className="hidden sm:block" /> or AMC?
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/75 sm:text-lg">
              Connect directly with our engineering team for immediate troubleshooting assistance, planned maintenance, or written estimates.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={`tel:+${BUSINESS_PHONE}`} className="flex h-[56px] w-full items-center justify-center rounded-lg bg-ember px-7 text-sm font-extrabold text-[#111315] shadow-lg transition hover:brightness-110 sm:w-auto">Call Now: {BUSINESS_PHONE_DISPLAY}</a>
              <a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello Oswal Genset Care, I need emergency generator repair or AMC support.')}`} target="_blank" rel="noreferrer" className="flex h-[56px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-7 text-sm font-extrabold text-[#071321] transition hover:bg-emerald-400 sm:w-auto"><MessageCircle size={18} /> WhatsApp Us</a>
              <a href="#services" className="flex h-[56px] w-full items-center justify-center rounded-lg border border-ember/70 bg-[#0b1b2b]/30 px-7 text-sm font-extrabold text-ember transition hover:border-ember hover:bg-ember hover:text-[#111315] sm:w-auto">View Generator Services</a>
            </div>
          </div>
        </section>
      </main>

      <div className={`fixed bottom-5 right-5 z-30 hidden flex-col gap-2 sm:flex ${brandsPanelVisible ? 'invisible' : ''}`}>
        <a href={`tel:+${BUSINESS_PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-bold text-[#111315] shadow-xl transition hover:brightness-110"><Phone size={16} /> Call {BUSINESS_PHONE_DISPLAY}</a>
        <a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello Oswal Genset Care, I need help with a generator.')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-[#071321] shadow-xl transition hover:bg-emerald-400" aria-label="WhatsApp Oswal Genset Care"><MessageCircle size={16} /> WhatsApp</a>
      </div>

      <SocialLinks className={`fixed bottom-[132px] right-5 z-30 hidden flex-col gap-2 sm:flex ${brandsPanelVisible ? 'invisible' : ''}`} />
      <div className={`fixed bottom-5 right-5 z-30 flex flex-col items-center gap-2 sm:hidden ${brandsPanelVisible ? 'invisible' : ''}`}>
        <div className="relative">
          {mobileSocialOpen && <SocialLinks className="absolute bottom-full right-0 mb-2 flex flex-col gap-2" />}
          <button type="button" aria-label={mobileSocialOpen ? 'Close social media links' : 'Open social media links'} aria-expanded={mobileSocialOpen} onClick={() => setMobileSocialOpen(!mobileSocialOpen)} className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue text-[#071321] shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {mobileSocialOpen ? <X size={20} /> : <Share2 size={20} />}
          </button>
        </div>
        <a href={`tel:+${BUSINESS_PHONE}`} aria-label={`Call ${BUSINESS_PHONE_DISPLAY}`} title="Call" className="flex h-11 w-11 items-center justify-center rounded-full bg-ember text-[#111315] shadow-xl"><Phone size={18} /></a>
        <a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello Oswal Genset Care, I need help with a generator.')}`} target="_blank" rel="noreferrer" aria-label="WhatsApp Oswal Genset Care" title="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-[#071321] shadow-xl"><MessageCircle size={18} /></a>
      </div>

      <footer className="bg-ink py-14 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-x-10 gap-y-12 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <a href="/" className="inline-flex items-center" aria-label="Oswal Genset Care home"><img src={oswalLogo} alt="Oswal Genset Care Chennai and Tamil Nadu" width="192" height="56" loading="lazy" className="h-14 w-48 rounded-md bg-white object-cover" /></a>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">Diesel generator sales,services, rentals, AMC and 24/7 repair support for Chennai and nearby areas.</p>
              <p className="mt-4 max-w-sm text-xs leading-6 text-white/80">{BUSINESS_ADDRESS}</p>
              <a className="mt-3 flex items-center gap-2 text-sm text-white/75 transition hover:text-brand-blue" href={`mailto:${BUSINESS_EMAIL}`}><Mail size={15} /> {BUSINESS_EMAIL}</a>
              <p className="mt-2 text-xs text-white/80">Key Contact: Manoharan B (CEO / Manager)</p>
              <a className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-ember transition hover:text-brand-blue" href="#about">Why Oswal Genset Care <ArrowRight size={15} /></a>
              <a className="mt-3 flex items-center gap-2 text-sm font-bold text-ember transition hover:text-brand-blue" href={`tel:+${BUSINESS_PHONE}`}><Phone size={15} /> 24/7 Helpline: {BUSINESS_PHONE_DISPLAY}</a>
            </div>
            <div>
              <h3 className="font-display text-base font-extrabold text-ember">Generator Services</h3>
              <div className="mt-5 grid gap-3 text-sm text-white/75">
                {serviceMenuItems.slice(0, 2).map(({ title, href }) => <a key={title} className="transition hover:text-brand-blue" href={href}>{title}</a>)}
              </div>
              <a className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-ember transition hover:text-brand-blue" href="#services">View all services <ArrowRight size={15} /></a>
            </div>
            <div>
              <h3 className="font-display text-base font-extrabold text-ember">Maintenance & Support</h3>
              <div className="mt-5 grid gap-3 text-sm text-white/75">
                {serviceMenuItems.slice(2).map(({ title, href }) => <a key={title} className="transition hover:text-brand-blue" href={href}>{title}</a>)}
                <a className="transition hover:text-brand-blue" href="#process">How it works</a>
                <a className="transition hover:text-brand-blue" href="#faqs">FAQs</a>
              </div>
            </div>
            <div>
              <h3 className="font-display text-base font-extrabold text-ember">Service Areas</h3>
              <div className="mt-5 grid gap-3 text-sm text-white/75">
                {serviceAreas.slice(0, 4).map((area) => <a key={area.slug} className="transition hover:text-brand-blue" href={getAreaPageUrl(area.slug)}>{area.name}</a>)}
              </div>
              <a className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-ember transition hover:text-brand-blue" href="#areas">View all service areas <ArrowRight size={15} /></a>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-white/80 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Oswal Genset Care. All rights reserved.</span>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
              <a className="transition hover:text-brand-blue" href="#about">About Us</a>
              <a className="transition hover:text-brand-blue" href="#quick-enquiry">Contact Us</a>
              <a className="transition hover:text-brand-blue" href="#faqs">FAQs</a>
              <a className="transition hover:text-brand-blue" href="#areas">Service Areas</a>
            </nav>
          </div>
        </div>
      </footer>
      </>
      )}
    </div>
  )
}

export default App
