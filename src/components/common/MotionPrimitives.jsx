import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '', y = 18 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  className = '',
}) {
  const isCentered = align === 'center'

  return (
    <Reveal className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : 'text-left'} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#00D9FF] uppercase ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-6 bg-[#087BFF]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}{' '}
        {highlight && <span className="text-[#00D9FF]">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#AAB4C8] sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  )
}
