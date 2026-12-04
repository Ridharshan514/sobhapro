import { ReactNode, forwardRef } from "react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "muted" | "gradient" | "dark";
  id?: string;
  parallax?: boolean;
}

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export const AnimatedSection = forwardRef<HTMLElement, AnimatedSectionProps>(
  ({ children, className, variant = "default", id, parallax }, ref) => {
    return (
      <motion.section
        ref={ref}
        id={id}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
        className={cn(
          "relative py-20 md:py-28 px-4 overflow-hidden",
          variant === "muted" && "bg-muted/50",
          variant === "gradient" && "gradient-hero text-primary-foreground",
          variant === "dark" && "gradient-dark text-primary-foreground",
          className
        )}
      >
        <div className="container relative z-10">{children}</div>
      </motion.section>
    );
  }
);
AnimatedSection.displayName = "AnimatedSection";

// Motion variants for children
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// Motion wrapper components
interface MotionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function FadeInUp({ children, className, delay = 0 }: MotionProps) {
  return (
    <motion.div
      variants={fadeInUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeInLeft({ children, className, delay = 0 }: MotionProps) {
  return (
    <motion.div
      variants={fadeInLeft}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeInRight({ children, className, delay = 0 }: MotionProps) {
  return (
    <motion.div
      variants={fadeInRight}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({ children, className, delay = 0 }: MotionProps) {
  return (
    <motion.div
      variants={scaleIn}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Animated Header
interface AnimatedHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
  accent?: boolean;
}

export function AnimatedHeader({ title, subtitle, className, light, accent }: AnimatedHeaderProps) {
  return (
    <div className={cn("text-center mb-16", className)}>
      {accent && (
        <motion.div
          variants={fadeInUp}
          className="flex justify-center mb-4"
        >
          <div className="line-accent" />
        </motion.div>
      )}
      <motion.h2
        variants={fadeInUp}
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-bold mb-4",
          light ? "text-primary-foreground" : "text-foreground"
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className={cn(
            "text-lg md:text-xl max-w-3xl mx-auto",
            light ? "text-primary-foreground/80" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

// Animated Hero Header
interface HeroHeaderProps {
  title: string;
  subtitle?: string;
}

export function HeroHeader({ title, subtitle }: HeroHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="relative gradient-hero text-primary-foreground py-24 md:py-32 px-4 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container text-center relative z-10">
        <motion.div variants={fadeInUp} className="flex justify-center mb-6">
          <div className="line-gold" />
        </motion.div>
        <motion.h1
          variants={fadeInUp}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-primary-foreground/85 max-w-3xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
