import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Research from '@/components/Research'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { generateMetadata as generateSEOMetadata, generateScholarlyArticleSchema } from '@/lib/seo'
import { publications } from '@/content/research'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Research & Publications',
  description: 'Research on LLM agent reliability and review-gated AI systems, with two published preprints, research experience and an academic CV.',
  url: '/research',
  keywords: ['research', 'preprints', 'LLM agents', 'AI reliability', 'publications'],
})

export default function ResearchPage() {
  return (
    <main className="min-h-screen">
      {publications.map(pub => (
        <script
          key={pub.slug}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateScholarlyArticleSchema(pub)) }}
        />
      ))}
      <Navbar />
      <div className="pt-20 md:pt-28">
        <Research />
      </div>
      <Contact />
      <Footer />
    </main>
  )
}
