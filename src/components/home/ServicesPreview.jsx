import { Link } from 'react-router-dom'
import { ArrowRight, Box, Cpu, Globe, Layers, ShieldCheck, ShoppingBag } from 'lucide-react'
import { servicesData } from '../../data/services'
import { Reveal, SectionHeading } from '../common/MotionPrimitives'

const iconMap = {
  Globe,
  ShoppingBag,
  Cpu,
  Layers,
  Box,
  ShieldCheck,
}

export default function ServicesPreview() {
  return (
    <section className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Capabilities"
            title="Solutions Built for the"
            highlight="Modern Web"
            description="From business websites and e-commerce platforms to custom dashboards and 3D interactive showcases."
            className="mx-0"
          />
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#00D9FF] transition hover:text-white"
          >
            All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Architectural 1px hairline grid */}
        <Reveal className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.08]">
          <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => {
              const Icon = iconMap[service.iconName] || Globe
              return (
                <article
                  key={service.id}
                  className="group flex h-full flex-col justify-between bg-[#070D1D] p-7 transition-colors duration-200 hover:bg-[#0B142B] sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-6 w-6 text-[#00D9FF] transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-[#AAB4C8]/60">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#AAB4C8]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition group-hover:text-[#00D9FF]"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
