import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import Seo from '../components/common/Seo'
import { Reveal, SectionHeading } from '../components/common/MotionPrimitives'
import { servicesData } from '../data/services'

const iconMap = {
  Globe,
  ShoppingBag,
  Cpu,
  Layers,
  Box,
  ShieldCheck,
}

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        path="/services"
        description="Explore Patel Tech Verse services: Website Development, E-Commerce Development, Custom Web Applications, UI/UX Design, 3D Interactive Websites, and Website Maintenance."
      />

      {/* Header */}
      <section className="relative pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="End-to-End Technology"
            highlight="Solutions"
            description="Every service is engineered for modern performance, responsive usability, and long-term business value."
          />

          {/* Quick Jump Pills */}
          <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-2.5">
            {servicesData.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-[#087BFF]/30 bg-[#0B1225]/85 px-4 py-2 text-xs font-medium text-[#AAB4C8] transition hover:border-[#00D9FF] hover:text-white sm:text-sm"
              >
                {service.title}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName] || Globe
            const quoteHref = `/quotation?service=${encodeURIComponent(service.id)}`

            return (
              <Reveal key={service.id} delay={index * 0.04}>
                <article
                  id={service.id}
                  className="glass-panel scroll-mt-28 overflow-hidden rounded-3xl border border-[#087BFF]/25 p-7 sm:p-10 lg:p-12"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                    {/* Left Overview */}
                    <div className="lg:col-span-6">
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D9FF]/35 bg-gradient-to-br from-[#087BFF]/20 to-[#8B5CF6]/20 text-[#00D9FF] shadow-[0_0_24px_rgba(8,123,255,0.2)]">
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </div>

                      <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                        {service.title}
                      </h2>

                      <div className="mt-4 inline-flex items-center rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#00D9FF]">
                        {service.pricingSummary}
                      </div>

                      <p className="mt-4 text-base leading-relaxed text-[#AAB4C8]">
                        {service.detailedDescription}
                      </p>

                      <div className="mt-6 rounded-2xl border border-white/10 bg-[#050816]/80 p-4">
                        <p className="text-xs font-semibold tracking-wider text-[#00D9FF] uppercase">
                          Ideal For
                        </p>
                        <p className="mt-1.5 text-sm text-[#AAB4C8]">{service.idealFor}</p>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <Link
                          to={quoteHref}
                          className="glow-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
                        >
                          Get a Quote
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                          to="/pricing"
                          className="text-sm font-medium text-[#AAB4C8] transition hover:text-[#00D9FF]"
                        >
                          View Packages &rarr;
                        </Link>
                      </div>
                    </div>

                    {/* Right Deliverables */}
                    <div className="rounded-2xl border border-white/10 bg-[#050816]/85 p-6 sm:p-7 lg:col-span-6">
                      <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
                        Key Capabilities &amp; Deliverables
                      </h3>
                      <ul className="mt-5 space-y-3.5">
                        {service.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-3 text-sm text-[#AAB4C8]">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
