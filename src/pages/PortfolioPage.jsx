import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Eye, Info } from 'lucide-react'
import Seo from '../components/common/Seo'
import { Reveal, SectionHeading } from '../components/common/MotionPrimitives'
import ProjectPreviewModal from '../components/common/ProjectPreviewModal'
import { portfolioCategories, portfolioProjects } from '../data/portfolio'

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'All Projects'
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === activeCategory)

  return (
    <>
      <Seo
        title="Portfolio"
        path="/portfolio"
        description="Explore Patel Tech Verse demonstration website concepts across E-Commerce, Business Websites, Admin Dashboards, and Interactive 3D Websites."
      />

      <section className="relative pt-14 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Concept Portfolio"
            title="Demonstration Projects &"
            highlight="Design Concepts"
            description="Browse realistic concept builds illustrating our approach to e-commerce stores, management dashboards, business websites, and interactive 3D experiences."
          />

          <Reveal delay={0.08} className="mx-auto mt-6 max-w-3xl">
            <div className="flex items-start gap-3 rounded-2xl border border-[#087BFF]/30 bg-[#0B1225]/90 px-4 py-3.5 text-xs text-[#AAB4C8] sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
              <span>
                All projects below are <strong className="text-white">demonstration concepts</strong>{' '}
                built to showcase design quality and technical architecture—not fabricated client
                case studies.
              </span>
            </div>
          </Reveal>

          {/* Category Filter Tabs */}
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Filter portfolio projects by category"
          >
            {portfolioCategories.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'glow-btn-primary text-white'
                      : 'border border-white/15 bg-[#0B1225]/80 text-[#AAB4C8] hover:border-[#00D9FF]/50 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="glass-panel glass-card-hover group flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative overflow-hidden border-b border-white/10 bg-[#050816]">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-[#00D9FF]/45 bg-[#050816]/88 px-3 py-1 text-xs font-semibold text-[#00D9FF] backdrop-blur-md">
                      {project.demoLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-xs font-semibold tracking-wider text-[#8B5CF6] uppercase">
                        {project.category}
                      </span>
                      <h2 className="mt-2 text-xl font-bold text-white">{project.title}</h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#AAB4C8]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="glow-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#00D9FF]" />
                        View Project
                      </button>

                      <Link
                        to={`/contact?service=${encodeURIComponent(project.relatedService)}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#AAB4C8] transition hover:text-[#00D9FF]"
                      >
                        Inquire
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ProjectPreviewModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  )
}
