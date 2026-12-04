import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

// Slow parallax hero background
interface CinematicHeroProps {
  children: ReactNode;
  backgroundImage: string;
  backgroundAlt: string;
  className?: string;
}

export function CinematicHero({
  children,
  backgroundImage,
  backgroundAlt,
  className
}: CinematicHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Very slow parallax for cinematic feel
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, -100]);

  const springBgY = useSpring(bgY, { stiffness: 30, damping: 30 });
  const springBgScale = useSpring(bgScale, { stiffness: 30, damping: 30 });

  return (
    <section
      ref={ref}
      className={cn("relative min-h-[70vh] md:min-h-screen flex items-center justify-center overflow-hidden", className)}
    >
      {/* Slow-moving background - centered and covering */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={{ y: springBgY, scale: springBgScale }}
      >
        <img
          src={backgroundImage}
          alt={backgroundAlt}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Enhanced gradient overlay for text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate/80 via-slate/60 to-slate" />

      {/* Content with fade on scroll */}
      <motion.div
        className="relative z-10 w-full"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        {children}
      </motion.div>
    </section>
  );
}

// Line-by-line text reveal on scroll
interface ScrollRevealTextProps {
  children: string;
  className?: string;
  as?: "p" | "h1" | "h2" | "h3" | "span";
  delay?: number;
}

export function ScrollRevealText({
  children,
  className,
  as: Component = "p",
  delay = 0
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <Component className={className}>{children}</Component>
      </motion.div>
    </div>
  );
}

// Progressive reveal section
interface ProgressiveRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}

export function ProgressiveReveal({
  children,
  className,
  delay = 0,
  direction = "up"
}: ProgressiveRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const directionConfig = {
    up: { initial: { y: 60, opacity: 0 }, animate: { y: 0, opacity: 1 } },
    left: { initial: { x: -60, opacity: 0 }, animate: { x: 0, opacity: 1 } },
    right: { initial: { x: 60, opacity: 0 }, animate: { x: 0, opacity: 1 } }
  };

  const config = directionConfig[direction];

  return (
    <motion.div
      ref={ref}
      initial={config.initial}
      animate={isInView ? config.animate : config.initial}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Editorial section with subtle background shift
interface EditorialSectionProps {
  children: ReactNode;
  className?: string;
  variant?: "light" | "muted" | "dark";
  id?: string;
}

export function EditorialSection({
  children,
  className,
  variant = "light",
  id
}: EditorialSectionProps) {
  const variantStyles = {
    light: "bg-slate text-slate-foreground",
    muted: "bg-slate/95 text-slate-foreground",
    dark: "bg-slate text-slate-foreground"
  };

  return (
    <section id={id} className={cn("relative", variantStyles[variant], className)}>
      {children}
    </section>
  );
}

// Slow parallax background section
interface SlowParallaxSectionProps {
  children: ReactNode;
  backgroundImage: string;
  backgroundAlt: string;
  className?: string;
  overlayOpacity?: number;
}

export function SlowParallaxSection({
  children,
  backgroundImage,
  backgroundAlt,
  className,
  overlayOpacity = 0.85
}: SlowParallaxSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [-30, 60]);
  const springBgY = useSpring(bgY, { stiffness: 30, damping: 25 });

  return (
    <section ref={ref} className={cn("relative overflow-hidden py-24 md:py-32", className)}>
      <motion.div
        className="absolute inset-0 -z-20"
        style={{ y: springBgY }}
      >
        <img
          src={backgroundImage}
          alt={backgroundAlt}
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-slate via-slate/95 to-slate"
        style={{ opacity: overlayOpacity }}
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

// Staggered children animation
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.15
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.1
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Staggered item
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1]
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Calm fade-in CTA
interface FadeInCTAProps {
  children: ReactNode;
  className?: string;
}

export function FadeInCTA({ children, className }: FadeInCTAProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 1,
        delay: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
