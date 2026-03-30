import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Youtube,
  ChevronDown,
  Star,
  ArrowRight,
  Menu,
  X,
  Shield,
  Award,
  TrendingUp,
  Layers,
  Wifi,
  Car,
  TreePine,
  Dumbbell,
  Waves,
  Coffee,
  CheckCircle,
  Play,
  ChevronRight,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
interface Property {
  id: number
  name: string
  location: string
  type: string
  price: string
  priceNote: string
  beds: string
  area: string
  status: string
  tag: string
  image: string
  gradient: string
}

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  rating: number
  avatar: string
}

interface Amenity {
  icon: React.ReactNode
  label: string
  desc: string
}

interface StatItem {
  value: string
  unit: string
  label: string
}

interface ProcessStep {
  step: string
  title: string
  desc: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PROPERTIES: Property[] = [
  {
    id: 1,
    name: 'AURUM Residences',
    location: 'Menteng, Central Jakarta',
    type: 'Luxury Apartment',
    price: 'IDR 3.2 B',
    priceNote: 'starting from',
    beds: '2 – 4 BR',
    area: '82 – 210 m²',
    status: 'Under Construction',
    tag: 'FLAGSHIP',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    gradient: 'from-obsidian-950 via-obsidian-900 to-transparent',
  },
  {
    id: 2,
    name: 'VERDURE Villas',
    location: 'Ubud, Bali',
    type: 'Private Villa',
    price: 'IDR 8.5 B',
    priceNote: 'starting from',
    beds: '3 – 5 BR',
    area: '350 – 600 m²',
    status: 'Ready Stock',
    tag: '80% SOLD OUT',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    gradient: 'from-obsidian-950 via-obsidian-900 to-transparent',
  },
  {
    id: 3,
    name: 'CREST Towers',
    location: 'SCBD, South Jakarta',
    type: 'Super Premium Condo',
    price: 'IDR 12 B',
    priceNote: 'starting from',
    beds: '1 – 3 BR',
    area: '55 – 280 m²',
    status: 'Pre-Launch',
    tag: 'NEW',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    gradient: 'from-obsidian-950 via-obsidian-900 to-transparent',
  },
]

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Mr. Hendra Wijaya',
    role: 'CEO, Nusantara Group',
    content:
      'AURUM Development truly understands world-class living standards. My unit in Menteng exceeded all expectations — from the materials to the outstanding after-sales service.',
    rating: 5,
    avatar: 'HW',
  },
  {
    id: 2,
    name: 'Dr. Sari Puspita',
    role: 'Professional & Property Investor',
    content:
      'The best investment I have ever made. Property value increased 35% in two years, and the build quality is second to none in its class.',
    rating: 5,
    avatar: 'SP',
  },
  {
    id: 3,
    name: 'Mr. Michael Santoso',
    role: 'Managing Director, Apex Capital',
    content:
      'The AURUM team was highly professional from the initial consultation through to the handover of keys. The interior design and architecture are true works of art.',
    rating: 5,
    avatar: 'MS',
  },
]

const STATS: StatItem[] = [
  { value: '18', unit: '+', label: 'Years of Experience' },
  { value: '47', unit: 'K+', label: 'Units Handed Over' },
  { value: '98', unit: '%', label: 'Satisfaction Rate' },
  { value: '32', unit: '', label: 'National Awards' },
]

const AMENITIES: Amenity[] = [
  { icon: <Waves size={22} />, label: 'Infinity Pool', desc: '50-metre infinity pool with panoramic city views' },
  { icon: <Dumbbell size={22} />, label: 'Premium Gym', desc: 'World-class fitness centre equipped with the latest machines' },
  { icon: <TreePine size={22} />, label: 'Sky Garden', desc: '2,000 m² elevated green hanging garden in the sky' },
  { icon: <Car size={22} />, label: 'Smart Parking', desc: 'AI-powered automated parking system' },
  { icon: <Wifi size={22} />, label: '10 Gbps Fiber', desc: 'Ultra-fast internet connectivity throughout the building' },
  { icon: <Coffee size={22} />, label: 'Sky Lounge', desc: 'Exclusive lounge with 360° panoramic views' },
]

const PROCESS_STEPS: ProcessStep[] = [
  { step: '01', title: 'Personal Consultation', desc: 'Our advisor team is here to understand your needs and vision for your dream home.' },
  { step: '02', title: 'Exclusive Tour', desc: 'Enjoy a private tour of the showroom and sample units with an immersive experience.' },
  { step: '03', title: 'Select & Reserve', desc: 'Choose your ideal unit and secure it with an easy and safe reservation process.' },
  { step: '04', title: 'Key Handover', desc: 'Our team ensures a seamless handover process delivered on schedule as promised.' },
]

// ─── Animation Variants ───────────────────────────────────────────────────────

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

// ─── Components ───────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 justify-center mb-4">
      <div className="w-8 h-px bg-gradient-to-r from-transparent to-gold-500" />
      <span className="section-label">{children}</span>
      <div className="w-8 h-px bg-gradient-to-l from-transparent to-gold-500" />
    </div>
  )
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} size={13} className="star-filled fill-current" />
      ))}
    </div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Projects', 'Amenities', 'About', 'Process', 'Testimonials', 'Contact']

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-obsidian-950/95 backdrop-blur-xl border-b border-gold-900/30 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 border border-gold-500/60 flex items-center justify-center">
              <Building2 size={16} className="text-gold-400" />
            </div>
            <div>
              <div className="font-accent text-sm font-semibold tracking-ultra text-gold-400 leading-none">AURUM</div>
              <div className="font-body text-[9px] tracking-mega text-obsidian-300 uppercase">Development</div>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {links.map((link) => (
              <button key={link} onClick={() => scrollTo(link)} className="nav-link">
                {link}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollTo('Contact')}
              className="hidden md:flex btn-gold px-5 py-2.5 rounded-sm text-xs font-semibold tracking-widest uppercase items-center gap-2"
            >
              Free Consultation
            </button>
            <button
              className="lg:hidden text-cream-100 p-1"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-obsidian-950/98 backdrop-blur-2xl border-b border-gold-900/30 px-5 py-6 flex flex-col gap-5 lg:hidden"
          >
            {links.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => scrollTo(link)}
                className="text-left nav-link text-base py-1"
              >
                {link}
              </motion.button>
            ))}
            <button
              onClick={() => scrollTo('Contact')}
              className="btn-gold px-5 py-3 rounded-sm text-xs font-semibold tracking-widest uppercase w-full text-center mt-2"
            >
              Free Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden hero-pattern">
      {/* Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?q=80&w=2362&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-950/80 via-obsidian-950/70 to-obsidian-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950/90 via-transparent to-obsidian-950/50" />
      </motion.div>

      {/* Gold Orb Decorations */}
      <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/3 w-96 h-96 rounded-full bg-gold-600/4 blur-3xl pointer-events-none" />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full pt-28 pb-16">
        <div className="max-w-3xl">

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="font-display font-light leading-[1.05] mb-6"
          >
            <span className="block text-cream-100 text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              Living That
            </span>
            <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              <span className="gold-shimmer italic">Surpasses</span>
            </span>
            <span className="block text-cream-100 text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              Expectations
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="font-body text-cream-300/70 text-base md:text-lg leading-relaxed max-w-xl mb-10"
          >
            We design not just properties, but a way of life. 
            With international architectural standards and premium materials, 
            every AURUM residence is a timeless masterpiece.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold px-8 py-4 rounded-sm text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2.5"
            >
              Explore Projects
              <ArrowRight size={16} />
            </button>
            <button className="btn-outline-gold px-8 py-4 rounded-sm text-sm font-medium tracking-widest uppercase flex items-center justify-center gap-2.5">
              <Play size={14} className="fill-current" />
              Watch Video
            </button>
          </motion.div>

          {/* Quick Stats Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex items-center gap-8 mt-14 pt-10 border-t border-white/10"
          >
            {[
              { v: '47K+', l: 'Units Handed Over' },
              { v: '18+', l: 'Years of Experience' },
              { v: '32', l: 'Awards' },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl md:text-3xl font-light text-gold-400 leading-none">{s.v}</div>
                <div className="font-body text-[11px] text-cream-300/50 uppercase tracking-wider mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] font-body tracking-mega text-cream-300/40 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-gold-500/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────
function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="stats" ref={ref} className="bg-obsidian-900/50 border-y border-gold-900/20 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-gold-900/30"
        >
          {STATS.map((stat) => (
            <motion.div key={stat.label} className="text-center px-4 md:px-8">
              <div className="stat-number text-4xl md:text-5xl lg:text-6xl">
                {stat.value}
                <span className="text-3xl md:text-4xl text-gold-600">{stat.unit}</span>
              </div>
              <div className="font-body text-xs text-cream-300/50 tracking-wider uppercase mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─── Featured Projects ─────────────────────────────────────────────────────────
function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14 md:mb-20"
        >
          <motion.div>
            <SectionLabel>Exclusive Portfolio</SectionLabel>
          </motion.div>
          <motion.h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-cream-100 mt-4 mb-4 leading-tight">
            Our <span className="italic text-gold-400">Featured</span> Projects
          </motion.h2>
          <motion.p className="font-body text-cream-300/60 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Every project is crafted with precision and dedication to deliver an unforgettable living experience.
          </motion.p>
        </motion.div>

        {/* Property Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7"
        >
          {PROPERTIES.map((p, i) => (
            <motion.div
              key={p.id}
              custom={i}
              className="property-card glass-card rounded-sm overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-56 md:h-64 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="card-image w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="badge-gold px-3 py-1 rounded-full text-[9px]">{p.tag}</span>
                </div>

                {/* Status */}
                <div className="absolute top-4 right-4">
                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-body font-medium tracking-wider uppercase
                    ${p.status === 'Ready Stock' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                      p.status === 'Pre-Launch' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                      'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                    {p.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="font-body text-[10px] text-gold-500 tracking-wider uppercase mb-1">{p.type}</div>
                    <h3 className="font-display text-xl md:text-2xl font-medium text-cream-100">{p.name}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 mb-4">
                  <MapPin size={12} className="text-gold-500/70" />
                  <span className="font-body text-xs text-cream-300/50">{p.location}</span>
                </div>

                {/* Specs */}
                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-white/5">
                  <div>
                    <div className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider">Type</div>
                    <div className="font-body text-sm text-cream-200">{p.beds}</div>
                  </div>
                  <div className="w-px h-6 bg-white/10" />
                  <div>
                    <div className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider">Size</div>
                    <div className="font-body text-sm text-cream-200">{p.area}</div>
                  </div>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider">{p.priceNote}</div>
                    <div className="font-display text-lg md:text-xl text-gold-400 font-medium">{p.price}</div>
                  </div>
                  <button className="btn-outline-gold px-4 py-2 rounded-sm text-[11px] flex items-center gap-1.5">
                    Details
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mt-10"
        >
          <button className="btn-outline-gold px-10 py-3.5 rounded-sm text-xs tracking-widest uppercase font-medium">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  )
}

// ─── About Section ────────────────────────────────────────────────────────────
function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const pillars = [
    { icon: <Shield size={18} />, title: 'Integrity', desc: 'Full commitment to every promise we make.' },
    { icon: <Award size={18} />, title: 'Excellence', desc: 'International standards in every construction detail.' },
    { icon: <TrendingUp size={18} />, title: 'Investment Value', desc: 'Our properties consistently grow in value over time.' },
    { icon: <Layers size={18} />, title: 'Innovation', desc: 'Leading-edge building technology and future-forward design.' },
  ]

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 section-alt relative overflow-hidden">
      {/* BG Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-sm overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800&q=80"
                  alt="AURUM Building"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/40 to-transparent" />
              </div>

              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-4 md:-right-8 glass-card rounded-sm p-4 md:p-5 max-w-[180px] shadow-dark floating-badge"
              >
                <div className="font-display text-3xl text-gold-400 leading-none mb-1">18+</div>
                <div className="font-body text-[11px] text-cream-300/60 uppercase tracking-wider leading-tight">Years of Customer Trust</div>
              </motion.div>

              {/* Second small image */}
              <div className="absolute -top-6 -left-4 md:-left-8 w-28 md:w-36 h-28 md:h-36 rounded-sm overflow-hidden border-2 border-obsidian-700 shadow-dark">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&q=80"
                  alt="Interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="order-1 lg:order-2"
          >
            <motion.div>
              <SectionLabel>About Us</SectionLabel>
            </motion.div>
            <motion.h2 className="font-display text-4xl md:text-5xl font-light text-cream-100 mt-4 mb-6 leading-tight">
              Building an{' '}
              <span className="italic text-gold-400">Enduring</span>
              {' '}Legacy Since 2006
            </motion.h2>
            <motion.p className="font-body text-cream-300/60 leading-relaxed mb-4 text-sm md:text-base">
              AURUM Development was born from the belief that premium property is not just about buildings, 
              but about creating a living ecosystem that enriches the soul and secures the future.
            </motion.p>
            <motion.p className="font-body text-cream-300/60 leading-relaxed mb-8 text-sm md:text-base">
              With a team of world-class architects and a philosophy of "craft over commodity", we have delivered 
              more than 47,000 units that residents are proud to call home.
            </motion.p>

            {/* Pillars */}
            <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4 mb-8">
              {pillars.map((p) => (
                <motion.div key={p.title} className="glass-card p-4 rounded-sm">
                  <div className="text-gold-400 mb-2">{p.icon}</div>
                  <div className="font-display text-base font-medium text-cream-100 mb-1">{p.title}</div>
                  <div className="font-body text-xs text-cream-300/50 leading-relaxed">{p.desc}</div>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold px-8 py-3.5 rounded-sm text-xs font-semibold tracking-widest uppercase flex items-center gap-2"
            >
              Learn More
              <ArrowRight size={14} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── Amenities Section ────────────────────────────────────────────────────────
function AmenitiesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="amenities" ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-900/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14 md:mb-18"
        >
          <motion.div>
            <SectionLabel>Premium Amenities</SectionLabel>
          </motion.div>
          <motion.h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-cream-100 mt-4 mb-4 leading-tight">
            World-Class{' '}
            <span className="italic text-gold-400">Living Standards</span>
          </motion.h2>
          <motion.p className="font-body text-cream-300/60 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Every amenity is designed to provide maximum comfort and enrich the everyday living experience.
          </motion.p>
        </motion.div>

        {/* Amenities Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {AMENITIES.map((a) => (
            <motion.div
              key={a.label}
              className="amenity-item glass-card rounded-sm p-5 md:p-6 flex items-start gap-4 group cursor-default"
            >
              <div className="amenity-icon text-gold-400">{a.icon}</div>
              <div>
                <div className="font-display text-lg font-medium text-cream-100 mb-1">{a.label}</div>
                <div className="font-body text-sm text-cream-300/50 leading-relaxed">{a.desc}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature Banner */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-10 md:mt-14 glass-card rounded-sm overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-center">
            <div className="flex-1 p-7 md:p-10">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle size={16} className="text-gold-400" />
                <span className="section-label text-xs">Quality Guarantee</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-light text-cream-100 mb-3 leading-tight">
                <span className="text-gold-400 italic">10-Year</span> Construction Warranty
              </h3>
              <p className="font-body text-cream-300/60 text-sm leading-relaxed max-w-md">
                We provide a full 10-year construction quality guarantee, 
                demonstrating our unwavering commitment to excellence.
              </p>
            </div>
            <div className="shrink-0 p-7 md:p-10 border-t md:border-t-0 md:border-l border-gold-900/20 flex flex-col items-center md:items-end gap-3">
              <div className="flex gap-2 flex-wrap justify-center md:justify-end">
                {['SNI Certified', 'ISO 9001', 'Green Building'].map((cert) => (
                  <span key={cert} className="badge-gold px-3 py-1.5 rounded-full text-[10px]">{cert}</span>
                ))}
              </div>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold px-6 py-3 rounded-sm text-xs font-semibold tracking-widest uppercase mt-2"
              >
                Contact Us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─── Process Section ──────────────────────────────────────────────────────────
function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="process" ref={ref} className="py-20 md:py-32 section-alt">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14 md:mb-20"
        >
          <motion.div>
            <SectionLabel>How We Work</SectionLabel>
          </motion.div>
          <motion.h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-cream-100 mt-4 leading-tight">
            A <span className="italic text-gold-400">Simple</span> & Transparent Process
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {PROCESS_STEPS.map((step, i) => (
            <motion.div key={step.step} className="relative">
              {/* Connector */}
              {i < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-gold-700/40 to-transparent z-0 -translate-y-1/2 ml-3" />
              )}

              <div className="glass-card rounded-sm p-6 md:p-7 h-full relative z-10 group hover:border-gold-700/30 transition-all duration-300">
                <div className="font-accent text-4xl md:text-5xl font-normal text-gold-900/60 leading-none mb-4 group-hover:text-gold-700/60 transition-colors duration-300">
                  {step.step}
                </div>
                <div className="timeline-dot mb-3" />
                <h3 className="font-display text-xl font-medium text-cream-100 mb-2">{step.title}</h3>
                <p className="font-body text-sm text-cream-300/50 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="testimonials" ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* BG Deco */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gold-900/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14 md:mb-20"
        >
          <motion.div>
            <SectionLabel>What They Say</SectionLabel>
          </motion.div>
          <motion.h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-cream-100 mt-4 leading-tight">
            Trust That Is{' '}
            <span className="italic text-gold-400">Priceless</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.id} className="testimonial-card rounded-sm p-6 md:p-8">
              {/* Quote Icon */}
              <div className="font-display text-5xl text-gold-800/60 leading-none mb-4">"</div>

              <p className="font-body text-cream-300/70 text-sm md:text-base leading-relaxed mb-6 italic">
                {t.content}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-600 to-gold-800 flex items-center justify-center">
                    <span className="font-accent text-xs font-semibold text-obsidian-900">{t.avatar}</span>
                  </div>
                  <div>
                    <div className="font-body text-sm font-medium text-cream-100">{t.name}</div>
                    <div className="font-body text-[11px] text-cream-300/40">{t.role}</div>
                  </div>
                </div>
                <StarRating rating={t.rating} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-14 flex flex-wrap justify-center gap-8 items-center"
        >
          {['Forbes Indonesia', 'Property Awards 2023', 'Kompas 100', 'Trusted Developer'].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-cream-300/30">
              <div className="w-1 h-1 rounded-full bg-gold-700" />
              <span className="font-body text-xs tracking-wider uppercase">{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─── CTA / Contact Section ────────────────────────────────────────────────────
function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" ref={ref} className="py-20 md:py-32 section-alt relative overflow-hidden">
      {/* BG Deco */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold-900/8 via-transparent to-transparent pointer-events-none" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gold-700/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Text */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div>
              <SectionLabel>Begin Your Journey</SectionLabel>
            </motion.div>
            <motion.h2 className="font-display text-4xl md:text-5xl font-light text-cream-100 mt-4 mb-6 leading-tight">
              Realise Your{' '}
              <span className="italic text-gold-400">Dream</span> Home Today
            </motion.h2>
            <motion.p className="font-body text-cream-300/60 leading-relaxed mb-8 text-sm md:text-base">
              Our personal advisor team is ready to help you find the property that best suits 
              your needs and budget. The first consultation is completely free and with no obligation.
            </motion.p>

            {/* Contact Info */}
            <motion.div variants={staggerContainer} className="space-y-4 mb-8">
              {[
                { icon: <Phone size={16} />, label: '24/7 Hotline', value: '+62 21 5000 8888' },
                { icon: <Mail size={16} />, label: 'Email', value: 'hello@aurumdevelopment.id' },
                { icon: <MapPin size={16} />, label: 'Head Office', value: 'Sudirman, South Jakarta' },
              ].map((c) => (
                <motion.div key={c.label} className="flex items-center gap-4">
                  <div className="amenity-icon w-10 h-10 text-gold-400">{c.icon}</div>
                  <div>
                    <div className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider">{c.label}</div>
                    <div className="font-body text-sm text-cream-200">{c.value}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Social */}
            <motion.div className="flex gap-3">
              {[Instagram, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 glass-card rounded-sm flex items-center justify-center text-cream-300/50 hover:text-gold-400 hover:border-gold-500/40 transition-all duration-200"
                >
                  <Icon size={15} />
                </button>
              ))}
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-card rounded-sm p-8 md:p-10 flex flex-col items-center justify-center gap-4 min-h-[400px] text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-500/15 border border-gold-500/30 flex items-center justify-center animate-pulse-gold">
                    <CheckCircle size={28} className="text-gold-400" />
                  </div>
                  <h3 className="font-display text-2xl text-cream-100">Thank You!</h3>
                  <p className="font-body text-cream-300/60 text-sm">Our team will be in touch within 24 hours. Welcome to the AURUM family.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass-card rounded-sm p-7 md:p-10 space-y-5"
                >
                  <div className="mb-2">
                    <h3 className="font-display text-2xl text-cream-100 mb-1">Free Consultation</h3>
                    <p className="font-body text-xs text-cream-300/40">Fill in the form and our team will be ready to assist you.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider block mb-1.5">Name</label>
                      <input className="form-input w-full px-4 py-3 rounded-sm text-sm" placeholder="Full name" required />
                    </div>
                    <div>
                      <label className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider block mb-1.5">Phone</label>
                      <input className="form-input w-full px-4 py-3 rounded-sm text-sm" placeholder="+62 ..." required />
                    </div>
                  </div>

                  <div>
                    <label className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider block mb-1.5">Email</label>
                    <input type="email" className="form-input w-full px-4 py-3 rounded-sm text-sm" placeholder="your@email.com" required />
                  </div>

                  <div>
                    <label className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider block mb-1.5">Project of Interest</label>
                    <select className="form-input w-full px-4 py-3 rounded-sm text-sm appearance-none">
                      <option value="" style={{ background: '#181818' }}>Select a project...</option>
                      {PROPERTIES.map((p) => (
                        <option key={p.id} value={p.name} style={{ background: '#181818' }}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-body text-[10px] text-cream-300/40 uppercase tracking-wider block mb-1.5">Message (Optional)</label>
                    <textarea className="form-input w-full px-4 py-3 rounded-sm text-sm resize-none" rows={3} placeholder="Tell us about your needs..." />
                  </div>

                  <button type="submit" className="btn-gold w-full py-4 rounded-sm text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2">
                    Send & Consult Now
                    <ArrowRight size={16} />
                  </button>

                  <p className="font-body text-[10px] text-cream-300/30 text-center">
                    Your data is secure and will never be shared with third parties.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-obsidian-950 border-t border-gold-900/20 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 border border-gold-500/60 flex items-center justify-center">
                <Building2 size={16} className="text-gold-400" />
              </div>
              <div>
                <div className="font-accent text-sm font-semibold tracking-ultra text-gold-400 leading-none">AURUM</div>
                <div className="font-body text-[9px] tracking-mega text-obsidian-300 uppercase">Development</div>
              </div>
            </div>
            <p className="font-body text-xs text-cream-300/40 leading-relaxed mb-5 max-w-[220px]">
              Crafting extraordinary living spaces with unparalleled luxury and timeless elegance since 2006.
            </p>
            <div className="flex gap-2">
              {[Instagram, Youtube].map((Icon, i) => (
                <button key={i} className="w-8 h-8 glass-card rounded-sm flex items-center justify-center text-cream-300/40 hover:text-gold-400 transition-colors duration-200">
                  <Icon size={13} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: 'Projects',
              links: ['AURUM Residences', 'VERDURE Villas', 'CREST Towers', 'Coming Soon'],
            },
            {
              title: 'Company',
              links: ['About Us', 'Management Team', 'Careers', 'News & Articles'],
            },
            {
              title: 'Services',
              links: ['Property Consultation', 'Property Management', 'Interior Design', 'After Sales'],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-body text-[10px] text-gold-400 uppercase tracking-mega mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <button className="font-body text-xs text-cream-300/40 hover:text-cream-300/80 transition-colors duration-200">
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-[11px] text-cream-300/30">
            © {year} AURUM Development Indonesia. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms & Conditions', 'Cookie Policy'].map((l) => (
              <button key={l} className="font-body text-[11px] text-cream-300/30 hover:text-cream-300/60 transition-colors duration-200">
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-obsidian-950 text-cream-100 min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <StatsSection />
      <ProjectsSection />
      <AboutSection />
      <AmenitiesSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}