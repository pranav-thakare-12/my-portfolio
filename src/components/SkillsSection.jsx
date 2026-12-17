import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  PieChart,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILL_RINGS } from '../data/portfolioData';
import { CircularProgress, SectionHeader, TiltCard } from './MotionPrimitives';

const ICON_MAP = {
  Code2,
  Layers,
  BarChart3,
  BrainCircuit,
  PieChart,
  Database,
  Wrench,
};

/**
 * Skills Section: Circular competency rings + 3D tilt bento cards grouped
 * into all 7 categories from the resume with animated progress bars.
 */
export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Analytics, Machine Learning & BI Toolkit"
          subtitle="Structured across programming, statistical analysis, machine learning models, SQL querying, and executive dashboarding."
        />

        {/* Top Strip: Animated Circular Progress Rings */}
        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {SKILL_RINGS.map((ring, idx) => (
            <motion.div
              key={ring.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card flex flex-col items-center rounded-2xl p-5 text-center sm:flex-row sm:text-left sm:gap-4"
            >
              <CircularProgress
                value={ring.value}
                max={ring.max}
                centerText={ring.display}
              />
              <div className="mt-3 sm:mt-0">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {ring.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {ring.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 7 Categorized Bento Cards with 3D Tilt & Animated Skill Bars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconKey] || Code2;
            const spanClass =
              category.id === 'data-analysis' ? 'md:col-span-2 lg:col-span-2' : '';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={spanClass}
              >
                <TiltCard className="glass-card p-6">
                  <div className="relative z-20 flex h-full flex-col justify-between">
                    <div>
                      {/* Card Title & Icon */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-md`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {category.title}
                          </h3>
                        </div>
                        <span className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                          {category.items.length} skills
                        </span>
                      </div>

                      {/* Skill Pills */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {category.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-slate-200/80 bg-white/80 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-700 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:text-cyan-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="mt-6 pt-3 border-t border-slate-200/60 dark:border-slate-800/80">
                      <div className="mb-1.5 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        <span>{category.barLabel}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: category.barPercent / 100 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: 'left' }}
                          className={`h-full w-full rounded-full bg-gradient-to-r ${category.accent}`}
                        />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
