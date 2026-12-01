'use client'

import Link from 'next/link'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { publications } from '@/content/research'
import { systemDesigns } from '@/content/system-design'
import { caseStudies } from '@/content/case-studies'

export default function Explore() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1, triggerOnce: true })

  const items = [
    {
      href: '/case-studies',
      title: 'Case Studies',
      text: 'The problem, the decisions and the trade-offs behind my biggest projects.',
      meta: `${caseStudies.length} write-ups`,
    },
    {
      href: '/system-design',
      title: 'System Design',
      text: 'Requirements, estimates and architecture, starting with Pastebin.',
      meta: `${systemDesigns.length} design${systemDesigns.length === 1 ? '' : 's'}`,
    },
    {
      href: '/research',
      title: 'Research',
      text: 'LLM agent reliability and review-gated AI systems, with published preprints.',
      meta: `${publications.length} preprints`,
    },
  ]

  return (
    <section id="explore" className="px-4 py-12 md:px-8 md:py-20">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
      >
        <div className="mb-8 text-center md:mb-12">
          <h2 className="mb-4 text-3xl font-bold text-[var(--text-primary)] md:text-4xl lg:text-5xl">Go deeper</h2>
          <div className="mx-auto h-0.5 w-32 bg-[var(--text-primary)]"></div>
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {items.map(item => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/30 p-6 transition-colors hover:border-[var(--text-primary)]"
              >
                <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">{item.meta}</span>
                <h3 className="mt-2 text-xl font-bold text-[var(--text-primary)] md:text-2xl">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">{item.text}</p>
                <span className="mt-5 text-sm font-medium text-[var(--text-primary)] group-hover:underline">Explore →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
