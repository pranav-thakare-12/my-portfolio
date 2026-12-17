import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderKanban, Sparkles } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeader, TiltCard } from './MotionPrimitives';

/**
 * Projects Section: 3D tilt glassmorphism bento cards showcasing all 4
 * real projects from Pranav's resume with metrics, tool badges, and links.
 */
export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Real-World Data, ML & BI Builds"
          subtitle="Interactive dashboards, SQL analytics pipelines, and machine learning applications built to answer real business questions."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard className="glass-card p-6 sm:p-7">
                <div className="relative z-20 flex h-full flex-col justify-between">
                  <div>
                    {/* Category & Featured Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                        <FolderKanban className="h-3.5 w-3.5" />
                        {project.category}
                      </span>

                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                          <Sparkles className="h-3 w-3" />
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Project Title */}
                    <h3 className="mt-4 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {project.title}
                    </h3>

                    {/* Key Metrics Row */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-lg bg-gradient-to-r from-cyan-500/12 to-indigo-500/12 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-200"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    {/* Description Bullets */}
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom: Tools Used + Live / GitHub Links */}
                  <div className="mt-6 border-t border-slate-200/70 pt-5 dark:border-slate-800">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-slate-200 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {(project.liveUrl || project.githubUrl) && (
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110"
                          >
                            Live App
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-cyan-300"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            GitHub Repository
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
