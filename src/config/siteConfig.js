/**
 * Centralized site configuration for PATEL TECH VERSE.
 * Update social URLs and logo path before production deployment.
 */
export const siteConfig = {
  brandName: 'PATEL TECH VERSE',
  tagline: 'Build. Innovate. Transform.',
  statement: 'Your Vision, Our Technology.',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://pateltechverse.example',

  /**
   * Place your official logo file in `public/logo.png` (or `.svg`) and set `logoUrl: '/logo.png'`
   * to render your exact original branding across the navbar and footer.
   */
  logoUrl: '',

  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  web3FormsAccessKey:
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '621b9000-ed7f-470d-b48c-542a094c5c13',

  ai: {
    assistantName: 'PATEL AI',
    // Set VITE_AI_API_ENDPOINT to your own AI backend URL or '/api/chat' (Vercel serverless proxy)
    endpoint: import.meta.env.VITE_AI_API_ENDPOINT || '',
    model: import.meta.env.VITE_AI_MODEL || '',
  },

  /**
   * Out-of-package add-on charges are NOT fixed — real-life scope & market rates apply.
   * Optionally set explicit INR numbers by add-on ID only if you choose to fix a rate.
   */
  customAddonPrices: {},

  contact: {
    email: 'pateltechverse@gmail.com',
    emailHref: 'mailto:pateltechverse@gmail.com?subject=Project%20Inquiry%20-%20PATEL%20TECH%20VERSE',
    phone: '+91 93284 49082',
    phoneHref: 'tel:+919328449082',
    whatsappNumber: '919328449082',
    whatsappUrl:
      'https://wa.me/919328449082?text=Hello%20Patel%20Tech%20Verse%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    instagramUrl: 'https://instagram.com/pateltechverse_placeholder',
    linkedinUrl: 'https://linkedin.com/company/pateltechverse-placeholder',
    socialIsPlaceholder: true,
  },
}
