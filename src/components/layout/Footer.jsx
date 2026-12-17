import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import BrandLogo from '../common/BrandLogo'
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from '../common/SocialIcons'
import { siteConfig } from '../../config/siteConfig'

const CURRENT_YEAR = new Date().getFullYear()

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Instant Quotation', to: '/quotation' },
  { label: 'Contact', to: '/contact' },
]

const footerServices = [
  { label: 'Website Development', to: '/services#website-development' },
  { label: 'E-Commerce Development', to: '/services#ecommerce-development' },
  { label: 'Custom Solutions', to: '/services#custom-web-applications' },
  { label: 'Website Maintenance', to: '/services#website-maintenance' },
]

export default function Footer() {

  return (
    <footer className="relative border-t border-[#087BFF]/20 bg-[#050816]/95">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <BrandLogo showTagline />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#AAB4C8]">
              {siteConfig.statement} We craft modern websites, e-commerce platforms, custom web
              applications, and interactive digital experiences engineered for forward-thinking
              businesses.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#AAB4C8]">
              <a href={siteConfig.contact.phoneHref} className="transition hover:text-[#00D9FF]">
                {siteConfig.contact.phone}
              </a>
              <a href={siteConfig.contact.emailHref} className="transition hover:text-[#00D9FF]">
                {siteConfig.contact.email}
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Contact"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#25D366]/35 bg-[#0B1225] text-[#25D366] transition hover:border-[#25D366] hover:bg-[#25D366]/10"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.emailHref}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#087BFF]/30 bg-[#0B1225] text-[#AAB4C8] transition hover:border-[#00D9FF] hover:text-[#00D9FF]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                aria-label="Call Mobile Number"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#087BFF]/30 bg-[#0B1225] text-[#AAB4C8] transition hover:border-[#00D9FF] hover:text-[#00D9FF]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (Placeholder)"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#087BFF]/30 bg-[#0B1225] text-[#AAB4C8] transition hover:border-[#00D9FF] hover:text-[#00D9FF]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (Placeholder)"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#087BFF]/30 bg-[#0B1225] text-[#AAB4C8] transition hover:border-[#00D9FF] hover:text-[#00D9FF]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1 text-sm text-[#AAB4C8] transition hover:text-[#00D9FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.to}
                    className="inline-flex items-center gap-1 text-sm text-[#AAB4C8] transition hover:text-[#00D9FF]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D9FF] transition hover:text-white"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#AAB4C8] sm:flex-row">
          <p>
            &copy; {CURRENT_YEAR} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="tracking-wide text-[#AAB4C8]/80">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
