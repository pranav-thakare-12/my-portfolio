import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Download,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton, TypingRoles } from './MotionPrimitives';

/**
 * Hero Section: Bold display typography, typing job titles, parallax photo
 * with glowing gradient frame, magnetic CTAs, and social links.
 */
export function HeroSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Parallax scroll transforms for hero visual
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Typography & CTAs */}
        <motion.div
          style={prefersReducedMotion ? {} : { y: textY }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Open to Data Analyst Opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 font-display text-4xl leading-[1.06] font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-[4.15rem] dark:text-white"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          {/* Typing role line */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-4 flex min-h-[2rem] flex-wrap items-center gap-2 text-lg text-slate-700 sm:text-xl dark:text-slate-300"
          >
            <span className="font-medium">Aspiring</span>
            <TypingRoles roles={PERSONAL_INFO.typingRoles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90"
          >
            {PERSONAL_INFO.tagline}
          </motion.p>

          {/* Location strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
          >
            <MapPin className="h-4 w-4 text-cyan-500" />
            <span>{PERSONAL_INFO.location}</span>
          </motion.div>

          {/* Magnetic Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 focus-visible:outline-cyan-400"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                className="glass-card inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300"
              >
                Contact Me
                <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>

            {/* Social Icon Links */}
            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pranav Thakare on LinkedIn"
                className="glass-card flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pranav Thakare on GitHub"
                className="glass-card flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Passport Photo with Glowing Gradient Frame & Parallax */}
        <motion.div
          style={prefersReducedMotion ? {} : { y: photoY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative">
            {/* Soft radial glow behind photo */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-cyan-500/35 via-sky-500/25 to-indigo-500/35 blur-2xl"
            />

            {/* Gradient border container */}
            <div className="relative rounded-[2.2rem] bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 p-[3px] shadow-2xl shadow-cyan-500/20">
              <div className="overflow-hidden rounded-[2.05rem] bg-white dark:bg-slate-950">
                <img
                  src={PERSONAL_INFO.photoUrl}
                  alt="Portrait of Pranav Dhananjay Thakare"
                  className="h-72 w-64 object-cover object-top sm:h-88 sm:w-76"
                />
              </div>
            </div>

            {/* Floating factual data badges */}
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card -bottom-4 -left-5 absolute rounded-2xl px-4 py-2.5 shadow-xl"
            >
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Core Stack
              </p>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Python · SQL · Power BI
              </p>
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card -right-4 top-6 absolute rounded-2xl px-3.5 py-2 shadow-xl"
            >
              <p className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                B.Tech CGPA
              </p>
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                8.11 / 10
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
