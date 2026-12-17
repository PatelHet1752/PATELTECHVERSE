import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Compass,
  Cpu,
  Eye,
  Handshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import Seo from '../components/common/Seo'
import { Reveal, SectionHeading } from '../components/common/MotionPrimitives'
import { siteConfig } from '../config/siteConfig'

const values = [
  {
    icon: Sparkles,
    title: 'Craftsmanship & Innovation',
    description:
      'We combine modern frontend architecture with thoughtful visual design to deliver digital products that feel current and enduring.',
  },
  {
    icon: ShieldCheck,
    title: 'Honesty & Transparency',
    description:
      'Clear scopes, realistic timelines, and honest pricing conditions—no inflated metrics or hidden commitments.',
  },
  {
    icon: Cpu,
    title: 'Engineering Reliability',
    description:
      'Clean, maintainable code built for speed, responsiveness, and dependable operation across devices.',
  },
  {
    icon: Handshake,
    title: 'Client-Focused Partnership',
    description:
      'We listen first, align around your business goals, and remain responsive from discovery through launch and beyond.',
  },
]

const approachSteps = [
  {
    title: 'Clarity Before Code',
    description:
      'Every project begins by mapping your business goals, user journeys, and technical constraints before designing or writing code.',
  },
  {
    title: 'Purposeful UI/UX Architecture',
    description:
      'We craft interfaces that guide visitors clearly—balancing futuristic aesthetics with intuitive navigation and readability.',
  },
  {
    title: 'Modular & Maintainable Builds',
    description:
      'Using React, Vite, and clean component architecture, your platform stays easy to extend as your business grows.',
  },
  {
    title: 'Performance & SEO Discipline',
    description:
      'Responsive layouts, semantic HTML, metadata, and lightweight motion ensure fast experiences for users and search engines.',
  },
]

const partnerReasons = [
  'Direct collaboration focused on your business requirements rather than generic templates.',
  'Clear package options ranging from launch-ready e-commerce stores to custom 3D experiences.',
  'Modern, mobile-first execution designed to strengthen customer credibility.',
  'Transparent scope boundaries covering hosting, domains, and third-party APIs upfront.',
  'Dedicated post-launch support and website maintenance pathways.',
]

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Us"
        path="/about"
        description="Learn about Patel Tech Verse—our mission, vision, values, and engineering approach to building modern websites, e-commerce platforms, and custom web solutions."
      />

      {/* Page Hero */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About Us"
            title="Your Vision,"
            highlight="Our Technology."
            description="Patel Tech Verse is a modern technology solutions agency dedicated to helping ambitious businesses establish a credible, high-performing digital presence."
          />
        </div>
      </section>

      {/* Introduction */}
      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="glass-panel rounded-3xl p-8 sm:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#00D9FF] uppercase">
                    Introduction
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                    Building Digital Foundations for Growing Businesses
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#AAB4C8]">
                    At <strong className="text-white">{siteConfig.brandName}</strong>, we believe
                    great technology should simplify growth, elevate brand trust, and deliver
                    effortless experiences for your customers. Whether you are launching your first
                    online store, upgrading a corporate website, or commissioning a bespoke
                    interactive web showcase, we engineer every detail with care.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#AAB4C8]">
                    Guided by our motto—<span className="text-white font-medium">{siteConfig.tagline}</span>—we
                    focus on clean code, responsive design, and transparent communication at every
                    stage of delivery.
                  </p>
                </div>

                <div className="grid gap-4 lg:col-span-5">
                  <div className="rounded-2xl border border-[#087BFF]/30 bg-[#050816]/85 p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087BFF]/15 text-[#00D9FF]">
                        <Target className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-white">Our Mission</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#AAB4C8]">
                      To help businesses establish a strong digital presence through modern,
                      reliable and innovative technology solutions.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#8B5CF6]/30 bg-[#050816]/85 p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#C4B5FD]">
                        <Eye className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-white">Our Vision</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#AAB4C8]">
                      To become a trusted technology partner for businesses looking to grow and
                      transform digitally.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles That Guide"
            highlight="Every Build"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, idx) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="glass-panel glass-card-hover h-full rounded-2xl p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#050816] text-[#00D9FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#AAB4C8]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Approach & Why Work With Us */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Our Approach"
                title="How We Deliver"
                highlight="Reliable Results"
                className="mx-0"
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {approachSteps.map((step, idx) => (
                  <Reveal key={step.title} delay={idx * 0.05}>
                    <div className="glass-panel h-full rounded-2xl p-5">
                      <div className="flex items-center gap-2.5 text-[#00D9FF]">
                        <Compass className="h-4 w-4 shrink-0" />
                        <h3 className="text-base font-bold text-white">{step.title}</h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#AAB4C8]">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal>
                <div className="glass-panel h-full rounded-3xl border border-[#00D9FF]/30 p-7 sm:p-8">
                  <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[#00D9FF] uppercase">
                    <Layers className="h-4 w-4" />
                    Why Businesses Work With Us
                  </div>
                  <h3 className="mt-3 text-2xl font-bold text-white">
                    Focused on Quality, Not Hype
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {partnerReasons.map((reason) => (
                      <li key={reason} className="flex items-start gap-3 text-sm text-[#AAB4C8]">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#087BFF] to-[#00D9FF]" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 border-t border-white/10 pt-6">
                    <Link
                      to="/contact"
                      className="glow-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white"
                    >
                      Start a Conversation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
