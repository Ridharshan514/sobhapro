import { motion, useInView, Variants } from "framer-motion";
import { useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Animation variants for scroll-triggered animations
export const scrollFadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const scrollFadeInLeft: Variants = {
  hidden: { opacity: 0, x: -80 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const scrollFadeInRight: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const scrollScaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

export const scrollRotateIn: Variants = {
  hidden: { opacity: 0, rotateY: 25, scale: 0.9 },
  visible: { 
    opacity: 1, 
    rotateY: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

export const staggerChildren: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
};

interface ScrollAnimateProps {
  children: ReactNode;
  className?: string;
  variant?: "fadeUp" | "fadeLeft" | "fadeRight" | "scale" | "rotate";
  delay?: number;
  once?: boolean;
  threshold?: number;
}

export function ScrollAnimate({ 
  children, 
  className, 
  variant = "fadeUp",
  delay = 0,
  once = true,
  threshold = 0.2
}: ScrollAnimateProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });
  
  const variants = {
    fadeUp: scrollFadeInUp,
    fadeLeft: scrollFadeInLeft,
    fadeRight: scrollFadeInRight,
    scale: scrollScaleIn,
    rotate: scrollRotateIn
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants[variant]}
      style={{ transitionDelay: `${delay}s` }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollStaggerProps {
  children: ReactNode;
  className?: string;
  once?: boolean;
  threshold?: number;
}

export function ScrollStagger({ 
  children, 
  className,
  once = true,
  threshold = 0.1
}: ScrollStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerChildren}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollItemProps {
  children: ReactNode;
  className?: string;
  variant?: "fadeUp" | "fadeLeft" | "fadeRight" | "scale" | "rotate";
}

export function ScrollItem({ 
  children, 
  className,
  variant = "fadeUp"
}: ScrollItemProps) {
  const variants = {
    fadeUp: scrollFadeInUp,
    fadeLeft: scrollFadeInLeft,
    fadeRight: scrollFadeInRight,
    scale: scrollScaleIn,
    rotate: scrollRotateIn
  };

  return (
    <motion.div variants={variants[variant]} className={className}>
      {children}
    </motion.div>
  );
}

// Counter animation for stats
interface AnimatedCounterProps {
  value: string;
  className?: string;
}

export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      className={className}
    >
      {value}
    </motion.span>
  );
}

// Text reveal animation
interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
}

export function TextReveal({ children, className, delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      className={cn("overflow-hidden", className)}
    >
      <motion.span
        initial={{ y: "100%" }}
        animate={isInView ? { y: 0 } : { y: "100%" }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </motion.div>
  );
}

// Parallax scroll effect for elements
interface ParallaxScrollProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxScroll({ children, speed = 0.5, className }: ParallaxScrollProps) {
  return (
    <motion.div
      initial={{ y: 0 }}
      whileInView={{ y: speed * -20 }}
      viewport={{ once: false, amount: 0 }}
      transition={{ duration: 0 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Glow effect on hover
interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlowCard({ children, className, glowColor = "primary" }: GlowCardProps) {
  return (
    <motion.div
      className={cn("relative group", className)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className={cn(
        "absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-75 blur-xl transition-all duration-500",
        glowColor === "primary" && "bg-primary/20",
        glowColor === "gold" && "bg-gold/20",
        glowColor === "copper" && "bg-copper/20",
        glowColor === "teal" && "bg-teal/20"
      )} />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
