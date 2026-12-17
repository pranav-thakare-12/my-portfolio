import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, ExternalLink, GraduationCap } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';

/**
 * Experience & Education Section: Animated vertical timeline with a
 * scroll-drawn glowing line and staggered card reveals.
 */
export function TimelineSection() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="timeline" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Experience & Education"
          title="Hands-on Data Science Journey"
          subtitle="Combining industry internship execution with a strong academic foundation in Computer Science and Data Science."
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl pl-8 sm:pl-12">
          {/* Static background track line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[2px] bg-slate-200 sm:left-5 dark:bg-slate-800"
          />

          {/* Scroll-driven animated glowing timeline line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : lineScaleY,
              transformOrigin: 'top',
            }}
            className="absolute top-2 bottom-2 left-3 w-[2px] bg-gradient-to-b from-cyan-400 via-sky-500 to-indigo-500 sm:left-5"
          />

          <div className="space-y-10">
            {TIMELINE_ITEMS.map((item, idx) => {
              const isExperience = item.type === 'experience';
              const Icon = isExperience ? Briefcase : GraduationCap;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="relative"
                >
                  {/* Animated timeline node */}
                  <span
                    aria-hidden="true"
                    className=" -left-8 sm:-left-10 absolute top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-cyan-400 bg-white text-cyan-600 shadow-md shadow-cyan-500/20 dark:bg-[#060913] dark:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <div className="glass-card rounded-3xl p-6 sm:p-8 transition hover:border-cyan-500/40">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-cyan-500/12 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                        {item.badge}
                      </span>

                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-cyan-600 sm:text-base dark:text-cyan-400">
                      {item.organization}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      {item.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tags & Links */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg bg-slate-200/75 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {item.links?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {item.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/12 px-3.5 py-1.5 text-xs font-semibold text-cyan-700 ring-1 ring-cyan-500/30 transition hover:bg-cyan-500 hover:text-white dark:text-cyan-300 dark:hover:text-slate-950"
                            >
                              {link.label}
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
