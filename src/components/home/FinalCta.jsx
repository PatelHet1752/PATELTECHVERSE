import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { Reveal } from '../common/MotionPrimitives'
import { WhatsAppIcon } from '../common/SocialIcons'
import { siteConfig } from '../../config/siteConfig'

export default function FinalCta() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-3xl border border-[#00D9FF]/35 px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#087BFF]/25 blur-[110px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 right-12 h-56 w-56 rounded-full bg-[#8B5CF6]/20 blur-[110px]"
              aria-hidden="true"
            />

            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Ready to Build Something <span className="text-gradient-brand">Amazing?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-[#AAB4C8] sm:text-lg">
                Let&apos;s turn your ideas into a powerful digital experience.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="glow-btn-primary inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white"
                >
                  Start Your Project
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#AAB4C8] sm:text-sm">
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050816]/80 px-4 py-2 transition hover:border-[#00D9FF]/50 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  WhatsApp Chat
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050816]/80 px-4 py-2 transition hover:border-[#00D9FF]/50 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#00D9FF]" />
                  Call {siteConfig.contact.phone}
                </a>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050816]/80 px-4 py-2 transition hover:border-[#00D9FF]/50 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#8B5CF6]" />
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
