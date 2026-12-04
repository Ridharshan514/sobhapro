import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "muted" | "gradient";
  id?: string;
}

export function Section({ children, className, variant = "default", id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-20 px-4",
        variant === "muted" && "bg-secondary",
        variant === "gradient" && "gradient-primary text-primary-foreground",
        className
      )}
    >
      <div className="container">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
}

export function SectionHeader({ title, subtitle, className, light }: SectionHeaderProps) {
  return (
    <div className={cn("text-center mb-12", className)}>
      <h2 className={cn("text-3xl md:text-4xl font-bold mb-4", light ? "text-primary-foreground" : "text-foreground")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-lg max-w-2xl mx-auto", light ? "text-primary-foreground/90" : "text-muted-foreground")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="gradient-primary text-primary-foreground py-16 md:py-20 px-4">
      <div className="container text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in-up">{title}</h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

// Enhanced section with 3D parallax layers
interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  backgroundLayer?: ReactNode;
  midgroundLayer?: ReactNode;
  foregroundLayer?: ReactNode;
  id?: string;
}

export function ParallaxSection({
  children,
  className,
  backgroundLayer,
  midgroundLayer,
  foregroundLayer,
  id
}: ParallaxSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Different speeds for each layer
  const bgY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const midY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const fgY = useTransform(scrollYProgress, [0, 1], [20, -60]);

  const springBg = useSpring(bgY, { stiffness: 50, damping: 20 });
  const springMid = useSpring(midY, { stiffness: 60, damping: 22 });
  const springFg = useSpring(fgY, { stiffness: 80, damping: 25 });

  return (
    <section ref={ref} id={id} className={cn("relative overflow-hidden", className)}>
      {/* Background Layer - Slowest */}
      {backgroundLayer && (
        <motion.div 
          className="absolute inset-0 pointer-events-none -z-20"
          style={{ y: springBg }}
        >
          {backgroundLayer}
        </motion.div>
      )}

      {/* Midground Layer */}
      {midgroundLayer && (
        <motion.div 
          className="absolute inset-0 pointer-events-none -z-10"
          style={{ y: springMid }}
        >
          {midgroundLayer}
        </motion.div>
      )}

      {/* Main Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Foreground Layer - Fastest */}
      {foregroundLayer && (
        <motion.div 
          className="absolute inset-0 pointer-events-none z-20"
          style={{ y: springFg }}
        >
          {foregroundLayer}
        </motion.div>
      )}
    </section>
  );
}

// Hero section with enhanced 3D effect
interface HeroSection3DProps {
  children: ReactNode;
  className?: string;
}

export function HeroSection3D({ children, className }: HeroSection3DProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section 
      ref={ref}
      className={cn("relative min-h-screen overflow-hidden", className)}
    >
      {/* Scaling background for depth */}
      <motion.div 
        className="absolute inset-0 -z-10"
        style={{ scale }}
      >
        <div className="absolute inset-0 gradient-hero" />
      </motion.div>

      {/* Main content with fade */}
      <motion.div 
        className="relative z-10"
        style={{ opacity, y }}
      >
        {children}
      </motion.div>
    </section>
  );
}

// Feature section with staggered 3D cards
interface FeatureSection3DProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}

export function FeatureSection3D({ children, className, title, subtitle }: FeatureSection3DProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.2"]
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className={cn("py-20 md:py-32", className)}>
      <div className="container">
        {(title || subtitle) && (
          <motion.div 
            className="text-center mb-16"
            style={{ y: titleY, opacity: titleOpacity }}
          >
            {title && (
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        
        {children}
      </div>
    </section>
  );
}
