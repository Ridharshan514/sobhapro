import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

// Staggered children with scroll trigger
interface StaggeredScrollProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggeredScroll({ children, className, staggerDelay = 0.1 }: StaggeredScrollProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Individual stagger item
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}

// Horizontal scroll reveal (slide in from sides)
interface SlideRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right";
  distance?: number;
}

export function SlideReveal({ 
  children, 
  className, 
  direction = "left",
  distance = 100 
}: SlideRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.4"]
  });

  const x = useTransform(
    scrollYProgress, 
    [0, 1], 
    [direction === "left" ? -distance : distance, 0]
  );
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  
  const springX = useSpring(x, { stiffness: 80, damping: 20 });

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, opacity }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

// Zoom reveal on scroll
interface ZoomRevealProps {
  children: ReactNode;
  className?: string;
}

export function ZoomReveal({ children, className }: ZoomRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.3"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.8, 1]);
  
  const springScale = useSpring(scale, { stiffness: 100, damping: 25 });

  return (
    <motion.div
      ref={ref}
      style={{ scale: springScale, opacity }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

// Rotate in on scroll
interface RotateRevealProps {
  children: ReactNode;
  className?: string;
  rotation?: number;
}

export function RotateReveal({ children, className, rotation = 10 }: RotateRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.4"]
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [rotation, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  
  const springRotate = useSpring(rotate, { stiffness: 80, damping: 20 });
  const springY = useSpring(y, { stiffness: 80, damping: 20 });

  return (
    <motion.div
      ref={ref}
      style={{ rotate: springRotate, y: springY, opacity }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

// Text reveal with clip animation
interface TextRevealProps {
  text: string;
  className?: string;
}

export function TextReveal({ text, className }: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.5"]
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.span 
        style={{ clipPath }}
        className="block"
      >
        {text}
      </motion.span>
    </div>
  );
}

// Floating animation with depth
interface FloatAnimationProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  distance?: number;
  delay?: number;
}

export function FloatAnimation({ 
  children, 
  className, 
  duration = 4,
  distance = 20,
  delay = 0
}: FloatAnimationProps) {
  return (
    <motion.div
      animate={{
        y: [0, -distance, 0],
        rotate: [0, 2, -2, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Pulse glow animation
interface PulseGlowProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

export function PulseGlow({ children, className, color = "hsl(var(--primary))" }: PulseGlowProps) {
  return (
    <motion.div
      animate={{
        boxShadow: [
          `0 0 20px ${color}33`,
          `0 0 40px ${color}66`,
          `0 0 20px ${color}33`,
        ],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Counter animation
interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

export function AnimatedNumber({ 
  value, 
  duration = 2, 
  className,
  suffix = "",
  prefix = ""
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.5"]
  });

  const animatedValue = useTransform(scrollYProgress, [0, 1], [0, value]);
  const springValue = useSpring(animatedValue, { duration: duration * 1000 });

  return (
    <motion.span ref={ref} className={className}>
      {prefix}
      <motion.span>
        {springValue.get().toFixed(0)}
      </motion.span>
      {suffix}
    </motion.span>
  );
}

// Shimmer text effect
interface ShimmerTextProps {
  children: ReactNode;
  className?: string;
}

export function ShimmerText({ children, className }: ShimmerTextProps) {
  return (
    <motion.span
      className={cn(
        "inline-block bg-gradient-to-r from-foreground via-primary to-foreground bg-[length:200%_100%] bg-clip-text text-transparent",
        className
      )}
      animate={{
        backgroundPosition: ["200% 0", "-200% 0"],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {children}
    </motion.span>
  );
}
