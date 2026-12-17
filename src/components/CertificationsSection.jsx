import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar } from 'lucide-react';
import { ACHIEVEMENT, CERTIFICATIONS } from '../data/portfolioData';
import { CircularProgress, SectionHeader } from './MotionPrimitives';

/**
 * Certifications & Achievements Section: Glassmorphism certification cards
 * paired with an animated circular gauge for the TCS iON NQT score.
 */
export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Credentials & Assessments"
          title="Certifications & Achievements"
          subtitle="Verified simulations, technical certifications, and standardized assessment performance."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 cols: 3 Certification Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card flex flex-col justify-between rounded-2xl p-6 transition hover:border-cyan-500/40"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 dark:text-cyan-300">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-cyan-600 dark:text-cyan-400">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {cert.highlight}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 border-t border-slate-200/70 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                  <span>{cert.date}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right 4 cols: Achievement Card with Circular Score Ring */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/12 px-3 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                  <Award className="h-3.5 w-3.5" />
                  Assessment
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Verified Score
                </span>
              </div>

              <div className="mt-6 flex items-center gap-5">
                <CircularProgress
                  value={ACHIEVEMENT.score}
                  max={ACHIEVEMENT.maxScore}
                  size={96}
                  strokeWidth={8}
                  centerText={`${ACHIEVEMENT.score}/${ACHIEVEMENT.maxScore}`}
                />
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {ACHIEVEMENT.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm font-semibold text-cyan-600 dark:text-cyan-400">
                    {ACHIEVEMENT.label}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 border-t border-slate-200/70 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {ACHIEVEMENT.description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
