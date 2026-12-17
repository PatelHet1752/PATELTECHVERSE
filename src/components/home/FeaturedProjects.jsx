import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye } from 'lucide-react'
import { portfolioProjects } from '../../data/portfolio'
import { Reveal, SectionHeading } from '../common/MotionPrimitives'
import ProjectPreviewModal from '../common/ProjectPreviewModal'

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const featured = portfolioProjects.filter((p) => p.featured)

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Concept & Demo Showcase"
            title="Featured"
            highlight="Projects"
            description="Explore interactive demonstration concepts crafted to illustrate our design standards and engineering architecture."
            className="mx-0"
          />
          <Link
            to="/portfolio"
            className="glow-btn-secondary inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
          >
            View All Projects
            <ArrowRight className="h-4 w-4 text-[#00D9FF]" />
          </Link>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <article className="glass-panel glass-card-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="relative overflow-hidden border-b border-white/10 bg-[#050816]">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#00D9FF]/45 bg-[#050816]/88 px-3 py-1 text-xs font-semibold text-[#00D9FF] backdrop-blur-md">
                      {project.demoLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#8B5CF6] uppercase">
                      {project.category} &bull; Concept Demo
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-white">{project.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#AAB4C8]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D9FF] transition hover:text-white"
                    >
                      <Eye className="h-4 w-4" />
                      Preview Demo Details
                    </button>
                    <Link
                      to={`/contact?service=${encodeURIComponent(project.relatedService)}`}
                      className="text-xs font-medium text-[#AAB4C8] transition hover:text-white"
                    >
                      Request Similar &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectPreviewModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
