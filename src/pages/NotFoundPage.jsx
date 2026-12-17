import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Seo from '../components/common/Seo'

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" path="/404" description="The requested page could not be found." />
      <section className="flex min-h-[65vh] items-center justify-center px-4 py-20">
        <div className="glass-panel max-w-lg rounded-3xl p-10 text-center">
          <p className="font-mono text-sm font-semibold tracking-widest text-[#00D9FF]">404</p>
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Page Not Found</h1>
          <p className="mt-3 text-sm text-[#AAB4C8]">
            The page you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/"
            className="glow-btn-primary mt-7 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </section>
    </>
  )
}
