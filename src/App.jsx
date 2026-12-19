import React, { useEffect, useRef, useState } from 'react'
import oswalLogo from './assets/oswalgensetcarelogo.png'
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
  MapPin,
  MessageCircle,
  Menu,
  MoveRight,
  Phone,
  PlugZap,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from 'lucide-react'

const BUSINESS_PHONE = '917418981555'
const BUSINESS_PHONE_DISPLAY = '+91 74189 81555'

const services = [
  {
    number: '01',
    slug: 'diesel-generator-sales',
    title: 'Diesel Generator Sales',
    description: 'Gensets from 5 kVA to 2,250 kVA for home, commercial and industrial power needs.',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80',
    tag: '5–2,250 kVA',
  },
  {
    number: '02',
    slug: 'generator-rentals',
    title: 'Generator Rentals',
    description: 'Rental generator options for temporary power, project sites and backup requirements.',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80',
    tag: 'Flexible power',
  },
  {
    number: '03',
    slug: 'generator-amc-maintenance',
    title: 'AMC & Maintenance',
    description: 'Annual Maintenance Contracts and planned servicing to help keep your genset ready.',
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=900&q=80',
    tag: 'Planned care',
  },
  {
    number: '04',
    slug: 'emergency-generator-repairs',
    title: '24/7 Emergency Repairs',
    description: 'Emergency generator repair support when your backup power needs attention.',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80',
    tag: 'Round-the-clock',
  },
]

const servicePages = [
  {
    slug: 'diesel-generator-sales',
    icon: Fuel,
    title: 'Diesel Generator Sales',
    description: 'Generator options from 5 kVA to 2,250 kVA, with brands including Cummins, Kirloskar, Ashok Leyland and Mahindra.',
    headingLead: 'Professional',
    headingAccent: 'Diesel Generator Sales',
    headingTail: 'in Chennai',
  },
  {
    slug: 'generator-rentals',
    icon: PlugZap,
    title: 'Generator Rentals',
    description: 'Ask about temporary and standby diesel generator rentals. Share your required capacity, rental period and site location to check availability.',
    headingLead: 'Professional',
    headingAccent: 'Generator Rentals',
    headingTail: 'in Chennai',
  },
  {
    slug: 'generator-amc-maintenance',
    icon: ShieldCheck,
    title: 'AMC & Maintenance',
    description: 'Annual Maintenance Contracts and planned servicing to help keep your diesel generator ready for when you need it.',
    headingLead: 'Generator',
    headingAccent: 'AMC & Maintenance',
    headingTail: 'in Chennai',
  },
  {
    slug: 'emergency-generator-repairs',
    icon: Wrench,
    title: '24/7 Emergency Repair',
    description: 'Get in touch for 24/7 emergency generator repair support. Share the brand, kVA and fault symptoms for assistance.',
    headingLead: 'Generator',
    headingAccent: 'Repair & Maintenance Services',
    headingTail: 'in Chennai',
  },
]

const serviceMenuItems = servicePages.map((service) => ({
  ...service,
  href: `/${encodeURIComponent(service.slug)}`,
}))

const serviceAreas = [
  { slug: 'keelkattalai', name: 'Keelkattalai' },
  { slug: 'kanchipuram', name: 'Kanchipuram' },
  { slug: 'medavakkam', name: 'Medavakkam' },
  { slug: 'pallikaranai', name: 'Pallikaranai' },
  { slug: 'madipakkam', name: 'Madipakkam' },
  { slug: 'kovilambakkam', name: 'Kovilambakkam' },
  { slug: 'nanganallur', name: 'Nanganallur' },
  { slug: 'velachery', name: 'Velachery' },
]

const brands = ['CUMMINS', 'KIRLOSKAR', 'ASHOK LEYLAND', 'MAHINDRA', 'EICHER', 'TATA', 'ESCORTS', 'GREAVES', 'KOEL']

const brandsIframeDocument = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    * { box-sizing: border-box; }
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
      main { padding: 26px 18px 20px; }
      .heading { align-items: flex-start; margin-bottom: 22px; }
      .description { font-size: 15px; }
      .controls { display: none; }
      .card { min-width: 190px; min-height: 145px; flex-basis: 190px; padding: 20px; }
    }
  </style>
</head>
<body>
  <main>
    <div class="heading">
      <div class="intro">
        <p class="eyebrow">Multi-brand generator support</p>
        <h1>Tell us what makes you run.</h1>
        <p class="description">Share the nameplate details or a photo of your genset when you enquire. We’ll confirm whether we can help with your model.</p>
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
  ['01', 'Call or WhatsApp', 'Share the brand, kVA and symptoms. We give a first diagnosis over the phone.'],
  ['02', 'On-site inspection', 'A technician reaches your site with diagnostic tools and common spares.'],
  ['03', 'Clear quote', 'You approve the cost before we start. No hidden charges.'],
  ['04', 'Repair & load test', 'We fix the fault, run a load test and hand over a service report.'],
]

const benefits = [
  { icon: Wrench, title: 'Sales, rental & service', body: 'Generator solutions for purchase, temporary use and ongoing care.' },
  { icon: Clock3, title: '24/7 emergency repairs', body: 'Round-the-clock support for urgent generator repair requirements.' },
  { icon: Cog, title: 'Multiple generator brands', body: 'Options from Cummins, Kirloskar, Ashok Leyland, Mahindra and more.' },
  { icon: ShieldCheck, title: 'AMC & after-sales care', body: 'Maintenance support to help keep your generator dependable.' },
  { icon: BatteryCharging, title: '5–2,250 kVA range', body: 'Generator capacity options for a range of power requirements.' },
  { icon: Gauge, title: 'Chennai & Kanchipuram', body: 'Serving customers from Keelkattalai and the Kanchipuram branch.' },
]

const repairItems = [
  { icon: Cog, title: 'Engine & fuel systems', body: 'Troubleshoot starting, fuel delivery, smoke, overheating and engine performance.' },
  { icon: PlugZap, title: 'Alternator & electrical', body: 'Investigate unstable output, winding issues, wiring faults and sensor readings.' },
  { icon: Gauge, title: 'Controls & AVR', body: 'Service automatic transfer, control panels, voltage regulation and protection.' },
  { icon: CircleHelp, title: 'Fault diagnosis', body: 'Trace unusual noise, low output, warning alarms or recurring shutdowns.' },
]

const faqs = [
  ['What generator capacities are available?', 'Oswal Genset Care supplies and rents generators from 5 kVA to 2,250 kVA. Share your load requirement and location to discuss suitable options.'],
  ['Which generator brands can I enquire about?', 'You can enquire about Cummins, Kirloskar, Ashok Leyland, Mahindra and other available brands. Contact us with your capacity and application.'],
  ['Do you provide generator rentals?', 'Yes. Contact us with your required capacity, rental period and site location to discuss availability and a quotation.'],
  ['Can I get AMC and emergency repair support?', 'Oswal Genset Care offers AMC and maintenance support, as well as 24/7 emergency generator repairs. Call or WhatsApp for assistance.'],
  ['Where are your locations?', 'The main office is in Keelkattalai, Chennai 600117, and there is a branch in Kanchipuram. Call to confirm service availability for your area.'],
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

function QuickEnquiryForm({ onSubmit, submitted, description, defaultCity, defaultService = '' }) {
  return (
    <form id="quick-enquiry" onSubmit={onSubmit} className="scroll-mt-24 rounded-2xl border border-ember/30 bg-white p-6 text-ink shadow-2xl sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-ember">Quick service enquiry</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight">Tell us what your generator needs</h2>
      </div>
      <p className="mb-5 text-sm leading-6 text-muted">{description}</p>
      <div className="grid gap-x-3 gap-y-5 sm:grid-cols-2">
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">Your name * <input required name="name" placeholder="Enter your name" className="h-14 rounded-lg border border-slate-200 px-3 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-ember focus:ring-2 focus:ring-amber-900/30" /></label>
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">Mobile number * <input required name="phone" type="tel" placeholder="10-digit mobile number" className="h-14 rounded-lg border border-slate-200 px-3 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-ember focus:ring-2 focus:ring-amber-900/30" /></label>
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">City / area * <input required name="city" defaultValue={defaultCity} placeholder="Your city or area" className="h-14 rounded-lg border border-slate-200 px-3 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-ember focus:ring-2 focus:ring-amber-900/30" /></label>
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">Service required *
          <select required name="service" defaultValue={defaultService} className="h-14 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-ink outline-none transition focus:border-ember focus:ring-2 focus:ring-amber-900/30"><option value="" disabled>Select service</option><option>Generator sales</option><option>Generator rental</option><option>AMC & maintenance</option><option>24/7 emergency repair</option><option>Other / not sure</option></select>
        </label>
      </div>
      <label className="mt-4 grid gap-1.5 text-xs font-semibold text-slate-300">Generator brand / capacity / requirement <textarea name="details" rows="3" placeholder="e.g. Cummins 125 kVA, for rental / purchase..." className="min-h-[92px] resize-none rounded-lg border border-slate-200 px-3 py-3 text-sm font-normal text-ink outline-none transition placeholder:text-slate-400 focus:border-ember focus:ring-2 focus:ring-amber-900/30" /></label>
      <button type="submit" className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-ember text-sm font-bold text-[#111315] transition hover:brightness-110">Send enquiry on WhatsApp <ArrowRight size={16} /></button>
      {submitted && <p role="status" className="mt-3 text-center text-xs font-medium text-emerald-400">Your enquiry is ready to send to Oswal Genset Care in WhatsApp.</p>}
      <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">Opens a WhatsApp chat with Oswal Genset Care.</p>
    </form>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const megaMenuRef = useRef(null)
  const routeSlug = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const selectedService = servicePages.find((service) => service.slug === routeSlug)
  const selectedArea = serviceAreas.find((area) => area.slug === routeSlug)
  const landingPage = selectedService || selectedArea
  const breadcrumbLabel = selectedService?.title || selectedArea?.name || null
  const heroDescription = selectedService
    ? `Oswal Genset Care provides ${selectedService.description} Contact us to discuss your requirement and confirm availability in Chennai or Kanchipuram.`
    : selectedArea
      ? `Looking for generator sales, rental or service in ${selectedArea.name}? Oswal Genset Care offers generators from 5 kVA to 2,250 kVA, AMC and 24/7 repair support. Call to confirm current availability for your area.`
      : 'Oswal Genset Care supplies, rents and maintains diesel generators from 5 kVA to 2,250 kVA. Serving homes, businesses and industries from Keelkattalai, Chennai and Kanchipuram.'
  const pageTitle = selectedService
    ? `${selectedService.title} | Oswal Genset Care`
    : selectedArea
      ? `Generator services in ${selectedArea.name} | Oswal Genset Care`
      : null

  useEffect(() => {
    if (!pageTitle) return
    document.title = pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', heroDescription)
  }, [heroDescription, pageTitle])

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
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-xs sm:px-8">
          <p className="flex items-center gap-2 text-white/75"><span className="h-1.5 w-1.5 rounded-full bg-ember" /> DG sales, rental & service · Chennai</p>
          <a href={`tel:+${BUSINESS_PHONE}`} className="hidden items-center gap-2 font-semibold transition hover:text-brand-blue sm:flex"><Phone size={13} /> {BUSINESS_PHONE_DISPLAY}</a>
        </div>
      </div>

      <header className="relative z-20 border-b border-slate-100 bg-white">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href={landingPage ? '/' : '#'} className="flex items-center gap-3" aria-label="Oswal Genset Care home">
            <img src={oswalLogo} alt="Oswal Genset Care" className="h-12 w-40 rounded-md bg-white object-cover" />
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
        <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-ink">
          <ol className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-5 text-sm sm:px-8">
            <li>
              {breadcrumbLabel
                ? <a href="/" className="text-white/70 transition hover:text-ember">Home</a>
                : <span aria-current="page" className="font-semibold text-white/80">Home</span>}
            </li>
            {breadcrumbLabel && <>
              <li aria-hidden="true" className="text-white/40">/</li>
              <li aria-current="page" className="font-bold text-ember">{breadcrumbLabel}</li>
            </>}
          </ol>
        </nav>
        <section className="hero-image relative isolate min-h-[710px] text-white lg:min-h-[690px]">
          <div className="mx-auto grid min-h-[710px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:min-h-[690px] lg:grid-cols-[minmax(0,1fr)_430px] lg:gap-8 lg:py-20 xl:grid-cols-[minmax(0,1fr)_560px] xl:gap-12">
            <div className="max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.15em] text-ember"><span className="h-px w-6 bg-ember" /> Oswal Genset Care · Chennai</div>
              <h1 className="font-display text-[42px] font-extrabold leading-[1.08] tracking-[-.055em] sm:text-6xl lg:text-[68px]">
                {selectedService ? (
                  <>
                    {selectedService.headingLead}{' '}
                    <span className="text-ember">{selectedService.headingAccent}</span>{' '}
                    {selectedService.headingTail}
                  </>
                ) : selectedArea ? (
                  <>
                    Generator Sales, Rental & Service in <span className="text-ember">{selectedArea.name}</span>
                  </>
                ) : (
                  <>
                    Diesel Gensets<br /><span className="text-ember">For Sale, Rent</span><br />& Service
                  </>
                )}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">{heroDescription}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`tel:+${BUSINESS_PHONE}`} className="inline-flex items-center gap-3 rounded-lg bg-ember px-6 py-4 text-sm font-bold text-[#111315] transition hover:brightness-110"><Phone size={16} /> Call {BUSINESS_PHONE_DISPLAY}</a>
                <a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello Oswal Genset Care, I would like to enquire about a generator.')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-600"><MessageCircle size={16} /> WhatsApp us</a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-6 text-sm text-white/80">
                <span className="flex items-center gap-2"><Check className="text-ember" size={17} /> 5–2,250 kVA</span>
                <span className="flex items-center gap-2"><Check className="text-ember" size={17} /> AMC & 24/7 repairs</span>
                <span className="flex items-center gap-2"><Check className="text-ember" size={17} /> Sales & rentals</span>
              </div>
            </div>

            <QuickEnquiryForm
              onSubmit={submitEnquiry}
              submitted={submitted}
              defaultCity="Keelkattalai, Chennai 600117"
              description="Share your requirements and our team will help with the next step."
            />
          </div>
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 hidden h-10 bg-gradient-to-t from-black/10 to-transparent lg:block" />
        </section>

        <section id="services" className="scroll-mt-20 bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <SectionHeading eyebrow="Our core services" title="Generator sales, rentals & maintenance." copy="Explore diesel generators for purchase or rent, plus AMC and emergency repair support for your site." />
              <a href="#quick-enquiry" className="mb-1 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-ink transition hover:text-ember">Discuss your requirements <MoveRight size={17} /></a>
            </div>
            <div className="mt-11 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => <article key={service.number} className="service-card group flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card">
                <div className="relative h-48 overflow-hidden bg-slate-200"><div className="service-image absolute inset-0" style={{ backgroundImage: `linear-gradient(0deg, rgba(11,27,43,.58), transparent 70%), url("${service.image}")` }} /><span className="absolute left-4 top-4 rounded-full bg-brand-blue px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0b1b2b]">{service.tag}</span></div>
                <div className="flex flex-1 flex-col p-5"><div className="mb-3 text-xs font-bold tracking-widest text-brand-blue">{service.number}</div><h3 className="font-display text-lg font-extrabold tracking-tight"><a href={getServicePageUrl(service.slug)} className="transition hover:text-brand-blue">{service.title}</a></h3><p className="mt-2 min-h-[68px] flex-1 text-sm leading-6 text-muted">{service.description}</p><a href={getServicePageUrl(service.slug)} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-ember">Learn more <ArrowRight size={15} /></a><a href={getServiceWhatsappUrl(service.title)} target="_blank" rel="noreferrer" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ember px-3 py-3 text-sm font-bold text-[#111315] transition hover:brightness-110"><MessageCircle size={16} /> Book Now (WhatsApp) <ArrowRight size={15} /></a></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[#0b1b2b]">
          <iframe
            title="Oswal Genset Care generator brands"
            srcDoc={brandsIframeDocument}
            className="block h-[410px] w-full border-0 sm:h-[440px]"
            loading="lazy"
            sandbox="allow-scripts"
          />
        </section>

        <section id="process" className="scroll-mt-16 bg-ink py-16 text-white sm:py-20">
          <div className="mx-auto max-w-[1480px] px-5 sm:px-8">
            <div className="mb-12">
              <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-ember">Easy service process</p>
              <h2 className="max-w-[950px] font-display text-4xl font-extrabold leading-tight tracking-[-.04em] sm:text-5xl lg:text-[54px]">How Our Generator Repair Service<br className="hidden sm:block" /> Works</h2>
              <p className="mt-5 text-base leading-7 text-white/65 sm:text-lg">Four straightforward steps from initial enquiry to fully verified power backup.</p>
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
            <div><SectionHeading eyebrow="Why choose Oswal" title="Your generator partner in Chennai." copy="Oswal Genset Care is a Chennai-based DG dealer, rental provider and maintenance company, headquartered in Keelkattalai with a branch in Kanchipuram." />
              <div className="mt-8 rounded-xl bg-cream p-5"><div className="flex gap-3"><BadgeCheck className="mt-0.5 shrink-0 text-ember" size={22} /><div><h3 className="font-display font-bold">A complete genset lifecycle</h3><p className="mt-1 text-sm leading-6 text-muted">Sales, rental, AMC and emergency repair support from one local team.</p></div></div></div>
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
                  'Diesel generator sales and rentals',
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
                <p className="mt-3 text-sm leading-6 text-muted">We value honest feedback from local customers. Find Oswal Genset Care on Google Maps to check the business listing or share your experience.</p>
              </div>
              <a href="https://www.google.com/maps/search/?api=1&query=Oswal+Genset+Care+Keelkattalai" target="_blank" rel="noreferrer" className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg border border-brand-blue/50 px-5 py-3 text-sm font-bold text-brand-blue transition hover:bg-brand-blue hover:text-[#0b1b2b] lg:mt-0">Find us on Google Maps <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section id="faqs" className="scroll-mt-20 bg-cream py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div><SectionHeading eyebrow="Good to know" title="Questions before you book?" copy="Helpful details about generator sales, rental, AMC and emergency repair." /><a href={`tel:+${BUSINESS_PHONE}`} className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-ember hover:text-white"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ember"><Phone size={18} /></span>Call {BUSINESS_PHONE_DISPLAY}</a></div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map(([question, answer], i) => <div key={question} className="py-5"><button className="flex w-full items-center justify-between gap-5 text-left" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span className="font-display text-base font-bold">{question}</span><ChevronDown size={18} className={`shrink-0 text-slate-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></button>{openFaq === i && <p className="max-w-2xl pt-3 pr-7 text-sm leading-7 text-muted">{answer}</p>}</div>)}
            </div>
          </div>
        </section>

        <section id="areas" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
              <div>
                <SectionHeading eyebrow="Our locations" title="Keelkattalai, Chennai & Kanchipuram." copy="Our main office is in Keelkattalai, Chennai 600117, with a branch in Kanchipuram. Call us to confirm product and service availability for your area." />
                <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {serviceAreas.map((area) => <a key={area.slug} href={getAreaPageUrl(area.slug)} className="rounded-lg border border-slate-200 px-3 py-3 text-xs font-semibold text-slate-300 transition hover:border-brand-blue hover:text-brand-blue">{area.name}</a>)}
                </div>
              </div>
              <div className="rounded-2xl bg-ink p-7 text-white sm:p-9"><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-blue">Call or WhatsApp</p><h3 className="mt-3 font-display text-2xl font-extrabold">{BUSINESS_PHONE_DISPLAY}</h3><p className="mt-3 max-w-lg text-sm leading-6 text-white/65">Contact Oswal Genset Care for diesel generator sales, rental, AMC, maintenance and emergency repairs.</p><div className="mt-6 flex flex-wrap gap-3"><a href={`tel:+${BUSINESS_PHONE}`} className="inline-flex items-center gap-2 rounded-lg bg-ember px-4 py-3 text-sm font-bold text-[#111315]"><Phone size={15} /> Call now</a><a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello Oswal Genset Care, I would like to enquire about your generator services.')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 text-sm font-bold text-white"><MessageCircle size={15} /> WhatsApp</a></div></div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-8 rounded-2xl bg-[#f7f3ef] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
              <div><p className="text-xs font-bold uppercase tracking-[.18em] text-ember">Need a genset?</p><h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Let’s discuss sales, rental or service.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Call or WhatsApp with your required capacity, application and location to get started.</p></div>
              <a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello Oswal Genset Care, I would like to enquire about a generator for my requirement.')}`} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ember px-5 text-sm font-bold text-[#111315] transition hover:brightness-110"><MessageCircle size={16} /> Book on WhatsApp</a>
            </div>
          </div>
        </section>

        <section className="bg-ember py-14 text-white sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#0b1b2b]">Oswal Genset Care · Chennai & Kanchipuram</p><h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-[-.04em] text-[#0b1b2b] sm:text-4xl">Sales, rental or repair support?</h2></div>
            <div className="flex flex-wrap gap-3"><a href={`tel:+${BUSINESS_PHONE}`} className="inline-flex items-center gap-3 rounded-lg bg-ink px-5 py-4 text-sm font-bold text-white transition hover:bg-black"><Phone size={16} /> Call now</a><a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello Oswal Genset Care, I need help with a generator.')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-lg bg-emerald-500 px-5 py-4 text-sm font-bold text-white transition hover:bg-emerald-600"><MessageCircle size={16} /> WhatsApp</a></div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-2">
        <a href={`tel:+${BUSINESS_PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-bold text-[#111315] shadow-xl transition hover:brightness-110"><Phone size={16} /> Call {BUSINESS_PHONE_DISPLAY}</a>
        <a href={`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hello Oswal Genset Care, I need help with a generator.')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-emerald-600" aria-label="WhatsApp Oswal Genset Care"><MessageCircle size={16} /> WhatsApp</a>
      </div>

      <footer className="bg-ink py-14 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-x-10 gap-y-12 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <a href="/" className="inline-flex items-center" aria-label="Oswal Genset Care home"><img src={oswalLogo} alt="Oswal Genset Care" className="h-14 w-48 rounded-md bg-white object-cover" /></a>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">Diesel generator sales, rentals, AMC and 24/7 repair support from Keelkattalai, Chennai, serving Kanchipuram and nearby areas.</p>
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
          <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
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
    </div>
  )
}

export default App
