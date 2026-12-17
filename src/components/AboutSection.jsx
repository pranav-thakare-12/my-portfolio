import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles, UserCheck } from 'lucide-react';
import { KEY_METRICS, PERSONAL_INFO } from '../data/portfolioData';
import { AnimatedCounter, SectionHeader } from './MotionPrimitives';

/**
 * About Section: Bento-grid layout combining Pranav's portrait,
 * resume summary, education snapshot, and animated real-data counters.
 */
export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="About Me"
          title="Turning complex datasets into actionable clarity."
          subtitle="Final-year Computer Science & Engineering (Data Science) student focused on analytics, statistical thinking, and visual storytelling."
        />

        {/* 2026 Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card flex flex-col items-center justify-center rounded-3xl p-6 text-center md:col-span-4"
          >
            <div className="rounded-full bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500 p-1 shadow-lg shadow-cyan-500/20">
              <img
                src={PERSONAL_INFO.photoUrl}
                alt="Pranav Dhananjay Thakare"
                className="h-36 w-36 rounded-full object-cover object-top"
                loading="lazy"
              />
            </div>

            <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
              {PERSONAL_INFO.name}
            </h3>
            <p className="mt-1 font-mono text-xs font-medium text-cyan-600 dark:text-cyan-400">
              B.Tech CSE (Data Science)
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/70 px-3 py-1 dark:bg-slate-800">
                <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                Jalgaon, Maharashtra
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/12 px-3 py-1 text-cyan-700 dark:text-cyan-300">
                <UserCheck className="h-3.5 w-3.5" />
                Seeking Data Analyst Role
              </span>
            </div>
          </motion.div>

          {/* Card 2: Narrative Summary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-7 md:col-span-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-600 uppercase dark:text-cyan-400">
                <Sparkles className="h-4 w-4" />
                Profile Summary
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-5 sm:grid-cols-2 dark:border-slate-800">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 dark:text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                    Education
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    G.H. Raisoni College of Engineering &amp; Management
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    2023 – Expected 2027
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:text-indigo-300">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                    Internship Experience
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Data Science Intern · Prodigy InfoTech
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Certificate &amp; Letter of Recommendation
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cards 3–6: Animated Real-Data Counters */}
          {KEY_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="glass-card group rounded-3xl p-6 transition hover:border-cyan-500/40 md:col-span-3"
            >
              <p className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                {metric.label}
              </p>
              <div className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
                <span className="bg-gradient-to-r from-cyan-500 to-indigo-500 bg-clip-text text-transparent">
                  <AnimatedCounter
                    value={metric.value}
                    decimals={metric.decimals}
                    suffix={metric.suffix}
                  />
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
