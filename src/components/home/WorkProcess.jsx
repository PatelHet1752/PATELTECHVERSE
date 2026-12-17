import { Reveal, SectionHeading } from '../common/MotionPrimitives'

const processSteps = [
  {
    step: '01',
    title: 'Understanding Requirements',
    description:
      'Analyze your business objectives, target audience, feature scope, and technical needs.',
  },
  {
    step: '02',
    title: 'Planning and Designing',
    description:
      'Structure site architecture, user flows, and modern UI/UX layouts tailored to your brand.',
  },
  {
    step: '03',
    title: 'Development',
    description:
      'Clean, modular engineering with responsive layouts, payment flows, and core integrations.',
  },
  {
    step: '04',
    title: 'Testing and Optimization',
    description:
      'Cross-device QA, performance tuning, form validation, and SEO structure verification.',
  },
  {
    step: '05',
    title: 'Launch and Support',
    description:
      'Smooth production deployment along with ongoing technical guidance and maintenance.',
  },
]

export default function WorkProcess() {
  return (
    <section className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="left"
          eyebrow="Work Process"
          title="From Idea to Launch in"
          highlight="Five Clear Phases"
          description="A structured engineering workflow keeps your project predictable, collaborative, and focused on quality."
          className="mx-0"
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {processSteps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.05}>
              <div className="relative border-t border-white/15 pt-6">
                <span className="font-mono text-xs font-bold tracking-widest text-[#00D9FF]">
                  STEP {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#AAB4C8]">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
