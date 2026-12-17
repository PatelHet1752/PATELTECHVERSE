import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../common/MotionPrimitives'

const studioPrinciples = [
  {
    index: '01',
    title: 'Creative Engineering',
    text: 'Layouts balanced between visual clarity, purposeful interaction, and authentic brand polish.',
  },
  {
    index: '02',
    title: 'Business-Aligned Strategy',
    text: 'Structured around clear user journeys, straightforward messaging, and customer trust.',
  },
  {
    index: '03',
    title: 'Production Readiness',
    text: 'Responsive across viewports, cleanly structured for SEO, and engineered for fast load speeds.',
  },
]

export default function AboutPreview() {
  return (
    <section className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#00D9FF] uppercase">
              <span className="h-px w-6 bg-[#087BFF]" aria-hidden="true" />
              <span>About Patel Tech Verse</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:leading-[1.15]">
              Technology Meets <span className="text-[#00D9FF]">Creativity.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#AAB4C8]">
              Patel Tech Verse is a technology solutions agency focused on creating modern digital
              experiences through professional web development, e-commerce solutions and custom
              technology services.
            </p>
            <div className="mt-8">
              <Link
                to="/about"
                className="glow-btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
              >
                Discover More
                <ArrowRight className="h-4 w-4 text-[#00D9FF]" />
              </Link>
            </div>
          </Reveal>

          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {studioPrinciples.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.06}>
                <div className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                  <span className="font-mono text-xs font-semibold text-[#00D9FF] sm:col-span-2">
                    {item.index}
                  </span>
                  <h3 className="text-lg font-bold text-white sm:col-span-4">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#AAB4C8] sm:col-span-6">
                    {item.text}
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
