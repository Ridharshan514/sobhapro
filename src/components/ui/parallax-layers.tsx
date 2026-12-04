import { ReactNode, useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

// Multi-layer parallax container
interface ParallaxContainerProps {
  children: ReactNode;
  className?: string;
}

export function ParallaxContainer({ children, className }: ParallaxContainerProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {children}
    </div>
  );
}

// Individual parallax layer with customizable speed
interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number; // -1 to 1, negative = slower (background), positive = faster (foreground)
  className?: string;
  direction?: "vertical" | "horizontal";
}

export function ParallaxLayer({ 
  children, 
  speed = 0.5, 
  className,
  direction = "vertical"
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const springConfig = { stiffness: 100, damping: 30, mass: 0.5 };
  
  const yRange = useTransform(scrollYProgress, [0, 1], [speed * 150, speed * -150]);
  const xRange = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100]);
  
  const y = useSpring(yRange, springConfig);
  const x = useSpring(xRange, springConfig);

  return (
    <motion.div
      ref={ref}
      style={direction === "vertical" ? { y } : { x }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

// Background layer (slowest)
export function BackgroundLayer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ParallaxLayer speed={-0.3} className={cn("absolute inset-0 -z-10", className)}>
      {children}
    </ParallaxLayer>
  );
}

// Midground layer (medium speed)
export function MidgroundLayer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ParallaxLayer speed={0.1} className={cn("relative z-0", className)}>
      {children}
    </ParallaxLayer>
  );
}

// Foreground layer (fastest)
export function ForegroundLayer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ParallaxLayer speed={0.4} className={cn("relative z-10", className)}>
      {children}
    </ParallaxLayer>
  );
}

// Scroll-based opacity and scale
interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.3"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  const springY = useSpring(y, { stiffness: 100, damping: 20 });
  const springScale = useSpring(scale, { stiffness: 100, damping: 20 });

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y: springY, scale: springScale }}
      transition={{ delay }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

// Layered depth section with multiple parallax layers
interface DepthSectionProps {
  children: ReactNode;
  backgroundContent?: ReactNode;
  foregroundContent?: ReactNode;
  className?: string;
}

export function DepthSection({ 
  children, 
  backgroundContent, 
  foregroundContent,
  className 
}: DepthSectionProps) {
  return (
    <ParallaxContainer className={className}>
      {backgroundContent && (
        <BackgroundLayer>
          {backgroundContent}
        </BackgroundLayer>
      )}
      <MidgroundLayer>
        {children}
      </MidgroundLayer>
      {foregroundContent && (
        <ForegroundLayer className="pointer-events-none absolute inset-0">
          {foregroundContent}
        </ForegroundLayer>
      )}
    </ParallaxContainer>
  );
}
