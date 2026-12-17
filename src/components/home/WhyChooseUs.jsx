import { Check } from 'lucide-react'
import { Reveal, SectionHeading } from '../common/MotionPrimitives'

const reasons = [
  {
    title: 'Modern and Responsive Designs',
    description:
      'Every interface adapts cleanly across smartphones, tablets, laptops, and desktop monitors.',
  },
  {
    title: 'Performance-Focused Development',
    description:
      'Lean assets, modular React architecture, and fast page transitions engineered for speed.',
  },
  {
    title: 'Professional User Experience',
    description:
      'Clear navigation, accessible contrast, and purposeful interactions that earn visitor trust.',
  },
  {
    title: 'Transparent Pricing',
    description:
      'Upfront package tiers, requirement-wise breakdowns, and zero hidden commitments.',
  },
  {
    title: 'Reliable Support',
    description:
      'Dependable technical assistance during deployment and ongoing site maintenance.',
  },
  {
    title: 'Customized Solutions',
    description:
      'Tailored features, dashboards, and integrations shaped around your exact business goals.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              align="left"
              eyebrow="Why Choose Us"
              title="Built on Precision,"
              highlight="Clarity & Trust"
              description="We focus on delivering clean engineering quality and honest communication on every build."
              className="mx-0"
            />
          </div>

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {reasons.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-2.5 pl-6 text-sm leading-relaxed text-[#AAB4C8]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
