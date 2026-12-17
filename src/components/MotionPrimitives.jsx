import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * 1. Animated Loading Screen
 * Animates Pranav's name in on initial page load, then smoothly exits.
 */
export function LoadingScreen({ name, onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1450);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  const letters = name.split('');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060913] px-6 text-white"
          aria-label="Loading portfolio"
        >
          <div className="mb-3 font-mono text-xs tracking-[0.3em] text-cyan-400 uppercase">
            Data Analytics Portfolio
          </div>

          <h2 className="flex flex-wrap justify-center font-display text-3xl font-bold tracking-tight sm:text-5xl">
            {letters.map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={char === ' ' ? 'w-3' : ''}
              >
                {char}
              </motion.span>
            ))}
          </h2>

          {/* Animated progress bar */}
          <div className="mt-6 h-1 w-56 overflow-hidden rounded-full bg-slate-800">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * 2. Custom Cursor with Glow (Desktop Fine Pointer Only)
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const glowX = useSpring(cursorX, { damping: 32, stiffness: 220, mass: 0.6 });
  const glowY = useSpring(cursorY, { damping: 32, stiffness: 220, mass: 0.6 });
  const dotX = useSpring(cursorX, { damping: 28, stiffness: 550 });
  const dotY = useSpring(cursorY, { damping: 28, stiffness: 550 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target;
      if (
        target &&
        target.closest('a, button, input, textarea, [data-interactive="true"]')
      ) {
        setIsHoveringInteractive(true);
      } else {
        setIsHoveringInteractive(false);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReducedMotion, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {/* Ambient radial glow following cursor */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="-translate-x-1/2 -translate-y-1/2 fixed top-0 left-0 h-72 w-72 rounded-full bg-cyan-500/12 blur-3xl dark:bg-cyan-400/14"
      />
      {/* Crisp outer ring */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isHoveringInteractive ? 1.55 : 1,
          borderColor: isHoveringInteractive
            ? 'rgba(34, 211, 238, 0.9)'
            : 'rgba(6, 182, 212, 0.45)',
        }}
        transition={{ duration: 0.15 }}
        className="-translate-x-1/2 -translate-y-1/2 fixed top-0 left-0 h-7 w-7 rounded-full border-[1.5px]"
      />
    </div>
  );
}

/**
 * 3. Floating Gradient Blobs + Subtle Data Particle Canvas
 */
export function ParticleBackground() {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = width < 768 ? 22 : 44;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.8 + 0.8,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const dotColor = isDark ? 'rgba(34, 211, 238, 0.35)' : 'rgba(8, 145, 178, 0.25)';
      const lineColor = isDark ? 'rgba(34, 211, 238, 0.08)' : 'rgba(8, 145, 178, 0.07)';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle data-grid backdrop */}
      <div className="data-grid-bg absolute inset-0 opacity-65" />

      {/* Floating ambient gradient blobs */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : { x: [0, 35, -20, 0], y: [0, -30, 25, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="-top-32 -left-24 absolute h-[28rem] w-[28rem] rounded-full bg-cyan-500/18 blur-[120px] dark:bg-cyan-500/15"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : { x: [0, -40, 25, 0], y: [0, 35, -25, 0], scale: [1, 0.95, 1.08, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="-right-24 top-1/3 absolute h-[30rem] w-[30rem] rounded-full bg-indigo-500/16 blur-[130px] dark:bg-indigo-500/14"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : { x: [0, 25, -25, 0], y: [0, -20, 20, 0] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="-bottom-32 left-1/3 absolute h-[24rem] w-[24rem] rounded-full bg-teal-400/14 blur-[120px]"
      />

      {/* Connected node particles */}
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />
      )}
    </div>
  );
}

/**
 * 4. Top Scroll Progress Bar
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 right-0 left-0 z-50 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500"
      aria-hidden="true"
    />
  );
}

/**
 * 5. Back To Top Floating Button
 */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-500/30 bg-white/85 text-cyan-600 shadow-lg shadow-cyan-500/15 backdrop-blur-md transition-colors hover:bg-cyan-500 hover:text-white dark:bg-slate-900/85 dark:text-cyan-300 dark:hover:bg-cyan-500 dark:hover:text-slate-950"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/**
 * 6. Typing Effect for Job Titles
 */
export function TypingRoles({ roles }) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(prefersReducedMotion ? roles[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayed(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayed.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }, 65);
    } else if (!isDeleting && displayed.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length - 1));
      }, 36);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex, roles, prefersReducedMotion]);

  return (
    <span className="inline-flex items-center font-mono text-lg font-semibold text-cyan-600 sm:text-xl dark:text-cyan-400">
      <span>{displayed}</span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-cyan-500"
        />
      )}
    </span>
  );
}

/**
 * 7. Magnetic Button Wrapper
 */
export function MagneticButton({ children, className = '' }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.2);
    y.set(offsetY * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? {} : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * 8. 3D Tilt Hover Card with Specular Sheen
 */
export function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 10;
    const rotateX = (0.5 - py) * 10;
    setTransform({
      rotateX,
      rotateY,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTransform({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          prefersReducedMotion
            ? {}
            : {
                rotateX: transform.rotateX,
                rotateY: transform.rotateY,
                y: hovered ? -4 : 0,
              }
        }
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={`relative h-full overflow-hidden rounded-2xl transition-shadow ${className}`}
      >
        {/* Subtle radial highlight following pointer */}
        {!prefersReducedMotion && hovered && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-70 transition-opacity"
            style={{
              background: `radial-gradient(circle 240px at ${transform.glareX}% ${transform.glareY}%, rgba(34, 211, 238, 0.14), transparent 70%)`,
            }}
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}

/**
 * 9. Animated Counter (counts up once in view)
 */
export function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    let start = null;
    const duration = 1100;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isInView, value, prefersReducedMotion]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * 10. Animated Circular Progress Ring
 */
export function CircularProgress({ value, max, size = 84, strokeWidth = 7, centerText }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(Math.max(value / max, 0), 1);

  return (
    <div ref={ref} className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-slate-800"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#cyanRingGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: prefersReducedMotion ? circumference * (1 - ratio) : circumference }}
          animate={
            isInView
              ? { strokeDashoffset: circumference * (1 - ratio) }
              : {}
          }
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="cyanRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute font-mono text-xs font-bold text-slate-900 dark:text-white">
        {centerText}
      </span>
    </div>
  );
}

/**
 * 11. Section Header & Reveal Wrapper
 */
export function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-2xl"
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-cyan-700 uppercase dark:text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
