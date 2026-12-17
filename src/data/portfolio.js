export const portfolioCategories = [
  'All Projects',
  'E-Commerce',
  'Business Websites',
  'Admin Dashboards',
  'Interactive Websites',
]

export const portfolioProjects = [
  {
    id: 'patel-fashion-store',
    title: 'Patel Fashion Store',
    demoLabel: 'E-commerce Demo',
    category: 'E-Commerce',
    featured: true,
    image: '/images/portfolio/patel-fashion-store.jpg',
    alt: 'Patel Fashion Store E-Commerce Website Demonstration Concept Preview',
    shortDescription:
      'A modern apparel & lifestyle e-commerce storefront concept featuring curated lookbooks, product filtering, variant selection, and seamless Razorpay-ready checkout.',
    overview:
      'Designed as a demonstration showcase for retail and D2C fashion brands, illustrating high-contrast editorial typography, fast product discovery, slide-over shopping bag, and mobile-first checkout UX.',
    capabilities: [
      'Category & size filtering',
      'Product quick-view & detailed galleries',
      'Slide-over cart & checkout flow',
      'Customer account & order summary UI',
    ],
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Razorpay Flow'],
    relatedService: 'E-Commerce Development',
  },
  {
    id: 'store-management-dashboard',
    title: 'Store Management Dashboard',
    demoLabel: 'Admin Panel Demo',
    category: 'Admin Dashboards',
    featured: true,
    image: '/images/portfolio/store-admin-dashboard.jpg',
    alt: 'Store Management Admin Panel Dashboard Demonstration Concept Preview',
    shortDescription:
      'An administrative control center concept for managing store inventory, order lifecycles, customer records, discount coupons, and sales metrics.',
    overview:
      'Built to demonstrate the Package 02 Admin Panel experience—giving merchants clear visibility over revenue trends, stock alerts, order fulfillment states, and promotional coupon controls.',
    capabilities: [
      'Sales overview & revenue trend charts',
      'Product CRUD & stock level indicators',
      'Order status tracking & customer directory',
      'Coupon code creation & management',
    ],
    stack: ['React', 'Tailwind CSS', 'Modular UI', 'Role-Based Views'],
    relatedService: 'Custom Web Applications',
  },
  {
    id: 'corporate-business-website',
    title: 'Corporate Business Website',
    demoLabel: 'Business Website Demo',
    category: 'Business Websites',
    featured: true,
    image: '/images/portfolio/corporate-business-site.jpg',
    alt: 'Corporate Business Website Demonstration Concept Preview',
    shortDescription:
      'A structured multi-page enterprise and consulting website concept built to communicate authority, showcase capabilities, and capture qualified business inquiries.',
    overview:
      'Created as a conceptual blueprint for modern B2B companies, featuring clean information hierarchy, glassmorphic service modules, transparent process timelines, and streamlined inquiry routing.',
    capabilities: [
      'Multi-page service & capability architecture',
      'High-clarity executive value proposition',
      'Lead capture & WhatsApp inquiry touchpoints',
      'SEO-structured headings and fast page transitions',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'SEO Architecture'],
    relatedService: 'Website Development',
  },
  {
    id: 'restaurant-website',
    title: 'Restaurant Website',
    demoLabel: 'Restaurant Website Demo',
    category: 'Business Websites',
    featured: true,
    image: '/images/portfolio/restaurant-website.jpg',
    alt: 'Upscale Restaurant Website Demonstration Concept Preview',
    shortDescription:
      'An atmospheric hospitality and dining website concept highlighting curated digital menus, chef specials, location details, and table reservation inquiries.',
    overview:
      'Demonstrates how hospitality brands can blend rich visual storytelling with practical usability—making menus effortless to browse on mobile and table inquiries accessible in one tap.',
    capabilities: [
      'Interactive digital menu & dietary tags',
      'Table reservation inquiry flow',
      'Chef showcase & ambience gallery',
      'Mobile-optimized hours & directions',
    ],
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
    relatedService: 'UI/UX Design',
  },
  {
    id: 'nebula-3d-product-showcase',
    title: 'Nebula Audio 3D Showcase',
    demoLabel: 'Interactive 3D Demo',
    category: 'Interactive Websites',
    featured: false,
    image: '/images/portfolio/interactive-3d-showcase.jpg',
    alt: 'Nebula Audio 3D Interactive Website Demonstration Concept Preview',
    shortDescription:
      'An interactive 3D product launch concept combining spatial lighting, scroll-choreographed sections, and real-time hardware specification overlays.',
    overview:
      'Showcases the visual direction for Package 04 custom interactive builds—pairing atmospheric 3D product presentation with responsive motion and optimized asset loading.',
    capabilities: [
      'Interactive 3D product showcase layout',
      'Scroll-triggered specification reveals',
      'Custom lighting & futuristic HUD accents',
      'Adaptive performance across desktop & mobile',
    ],
    stack: ['React', 'Three.js / R3F', 'Framer Motion', 'Tailwind CSS'],
    relatedService: '3D Interactive Websites',
  },
]
